// VitePress 1.6 mounts its search dialog and opens the full MiniSearch index
// together. Keep the stock dialog, keyboard shortcuts and saved-query support.
export function deferSearchIndex() {
  return {
    name: 'wiki-defer-search-index',
    enforce: 'pre',
    transform(source, id) {
      if (!id.replaceAll('\\', '/').endsWith('/vitepress/dist/client/theme-default/components/VPLocalSearchBox.vue')) return
      const indexStart = 'const searchIndex = computedAsync(async () =>'
      const queryReady = 'const showDetailedList = '
      if (!source.includes(indexStart) || !source.includes(queryReady)) {
        this.warn('VitePress search component changed; keeping its default index loading behavior.')
        return
      }
      // Latch once per dialog so every keystroke reuses the same parsed index.
      return source
        .replace(indexStart, `const indexRequested = ref(false)\n${indexStart} !indexRequested.value ? undefined :`)
        .replace(queryReady, `watch(filterText, query => { if (query.trim()) indexRequested.value = true }, { immediate: true })\n\n${queryReady}`)
    },
  }
}
