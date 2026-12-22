import { fileURLToPath } from 'node:url'

const searchClientModule = fileURLToPath(
  new URL('../.vitepress/theme/wiki-search-client.js', import.meta.url)
).replaceAll('\\', '/')

// VitePress 1.6 mounts its search dialog and parses the full MiniSearch index
// synchronously on the main thread, and serializes custom MiniSearch functions
// into `_vp-fn_` / `new Function()` (blocked by strict CSP). Defer index
// loading until the first query, offload MiniSearch to a Web Worker with
// statically imported options, and strip function options before HTML emit.
export function deferSearchIndex(miniSearchConfig) {
  let isSsrBuild = false
  return {
    name: 'wiki-defer-search-index',
    enforce: 'pre',
    configResolved(config) {
      isSsrBuild = config.command === 'build' && Boolean(config.build?.ssr)
    },
    transform(source, id) {
      if (!id.replaceAll('\\', '/').endsWith('/vitepress/dist/client/theme-default/components/VPLocalSearchBox.vue')) return

      const miniSearchImport = "import MiniSearch, { type SearchResult } from 'minisearch'"
      const searchIndexBlock = `const searchIndex = computedAsync(async () =>
  markRaw(
    MiniSearch.loadJSON<Result>(
      (await searchIndexData.value[localeIndex.value]?.())?.default,
      {
        fields: ['title', 'titles', 'text'],
        storeFields: ['title', 'titles'],
        searchOptions: {
          fuzzy: 0.2,
          prefix: true,
          boost: { title: 4, text: 2, titles: 1 },
          ...(theme.value.search?.provider === 'local' &&
            theme.value.search.options?.miniSearch?.searchOptions)
        },
        ...(theme.value.search?.provider === 'local' &&
          theme.value.search.options?.miniSearch?.options)
      }
    )
  )
)`
      const queryReady = 'const showDetailedList = '
      const debouncedWatchStart = 'debouncedWatch('
      const searchExecutionBlock = `    // Search
    results.value = index
      .search(filterTextValue)
      .slice(0, 16) as (SearchResult & Result)[]
    enableNoResults.value = true`

      const normalized = source.replaceAll('\r\n', '\n')
      const requiredAnchors = [
        miniSearchImport,
        searchIndexBlock,
        queryReady,
        debouncedWatchStart,
        searchExecutionBlock,
      ]
      if (requiredAnchors.some((anchor) => !normalized.includes(anchor))) {
        this.warn('VitePress search component changed; keeping its default index loading behavior.')
        return
      }

      const workerIndexBlock = `const indexRequested = ref(false)
const searchBridge = createWikiSearchBridge()
onBeforeUnmount(() => {
  searchBridge.dispose()
})
const searchIndex = computedAsync(async () => {
  if (!indexRequested.value) return undefined
  const indexJson = (await searchIndexData.value[localeIndex.value]?.())?.default
  if (!indexJson) return undefined
  const miniSearchConfig = theme.value.search?.provider === 'local'
    ? theme.value.search.options?.miniSearch
    : undefined
  return markRaw(
    await searchBridge.loadIndex(indexJson, {
      fields: ['title', 'titles', 'text'],
      storeFields: ['title', 'titles'],
      searchOptions: {
        fuzzy: 0.2,
        prefix: true,
        boost: { title: 4, text: 2, titles: 1 },
        ...miniSearchConfig?.searchOptions
      },
      ...miniSearchConfig?.options
    })
  )
})`

      const asyncSearchExecutionBlock = `    // Search
    const requestId = ++latestSearchRequestId
    const searchResults = await index.search(filterTextValue, 16)
    if (canceled || requestId !== latestSearchRequestId || searchResults === null) return
    results.value = searchResults as (SearchResult & Result)[]
    enableNoResults.value = true`

      // Latch once per dialog so every keystroke reuses the same worker-backed index.
      return normalized
        .replace(
          miniSearchImport,
          `${miniSearchImport}\nimport { createWikiSearchBridge } from ${JSON.stringify(searchClientModule)}`
        )
        .replace(searchIndexBlock, workerIndexBlock)
        .replace(
          queryReady,
          `watch(filterText, query => { if (query.trim()) indexRequested.value = true }, { immediate: true })\n\n${queryReady}`
        )
        .replace(
          debouncedWatchStart,
          `let latestSearchRequestId = 0\n\n${debouncedWatchStart}`
        )
        .replace(searchExecutionBlock, asyncSearchExecutionBlock)
    },
    closeBundle() {
      // By the time the SSR bundle finishes, localSearchPlugin has already built
      // the index. Stripping function options before HTML rendering keeps
      // window.__VP_SITE_DATA__ pure JSON without `new Function()` eval.
      if (isSsrBuild && miniSearchConfig) {
        delete miniSearchConfig.options
      }
    },
  }
}
