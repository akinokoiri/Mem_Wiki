import { fileURLToPath } from 'node:url'

const wikiSearchModule = JSON.stringify(
  fileURLToPath(new URL('../.vitepress/data/wiki-search.js', import.meta.url)).replaceAll('\\', '/')
)

// VitePress 1.6 mounts its search dialog and opens the full MiniSearch index
// together. Keep the stock dialog, keyboard shortcuts and saved-query support.
// Also import custom MiniSearch functions statically in the browser bundle so
// VitePress does not emit `_vp-fn_` / `new Function()` into HTML (blocked by CSP).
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
      const scriptSetup = '<script lang="ts" setup>'
      const indexStart = 'const searchIndex = computedAsync(async () =>'
      const queryReady = 'const showDetailedList = '
      const optionsSpread = 'theme.value.search.options?.miniSearch?.options)'
      if (
        !source.includes(scriptSetup) ||
        !source.includes(indexStart) ||
        !source.includes(queryReady) ||
        !source.includes(optionsSpread)
      ) {
        this.warn('VitePress search component changed; keeping its default index loading behavior.')
        return
      }
      // Latch once per dialog so every keystroke reuses the same parsed index.
      return source
        .replace(scriptSetup, `${scriptSetup}\nimport { wikiSearchOptions as __wikiSearchOptions } from ${wikiSearchModule}`)
        .replace(indexStart, `const indexRequested = ref(false)\n${indexStart} !indexRequested.value ? undefined :`)
        .replace(optionsSpread, `${optionsSpread},\n        ...__wikiSearchOptions.options`)
        .replace(queryReady, `watch(filterText, query => { if (query.trim()) indexRequested.value = true }, { immediate: true })\n\n${queryReady}`)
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
