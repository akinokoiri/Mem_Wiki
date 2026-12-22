import MiniSearch from 'minisearch'
import { wikiSearchOptions } from '../data/wiki-search.js'

export function buildWorkerMiniSearchOptions(searchOptions = {}) {
  return {
    fields: ['title', 'titles', 'text'],
    storeFields: ['title', 'titles'],
    ...wikiSearchOptions.options,
    searchOptions: {
      fuzzy: 0.2,
      prefix: true,
      boost: { title: 4, text: 2, titles: 1 },
      ...wikiSearchOptions.searchOptions,
      ...searchOptions,
    },
  }
}

export function createSearchWorkerHandler(postMessage) {
  let searchIndex = null

  return function handleMessage(message) {
    if (!message || typeof message !== 'object') return
    const { type, id } = message

    try {
      if (type === 'init') {
        const { indexJson, searchOptions } = message
        searchIndex = MiniSearch.loadJSON(
          indexJson,
          buildWorkerMiniSearchOptions(searchOptions)
        )
        postMessage({ type: 'init-ok', id })
        return
      }

      if (type === 'search') {
        const { query = '', limit = 16 } = message
        if (!searchIndex) {
          postMessage({ type: 'error', id, message: 'Search index is not initialized.' })
          return
        }
        const results = query ? searchIndex.search(query).slice(0, limit) : []
        postMessage({ type: 'search-result', id, results })
      }
    } catch (error) {
      postMessage({
        type: 'error',
        id,
        message: error instanceof Error ? error.message : String(error),
      })
    }
  }
}

if (typeof self !== 'undefined' && typeof self.addEventListener === 'function' && typeof self.postMessage === 'function') {
  const handleMessage = createSearchWorkerHandler((payload) => self.postMessage(payload))
  self.addEventListener('message', (event) => {
    handleMessage(event.data)
  })
}
