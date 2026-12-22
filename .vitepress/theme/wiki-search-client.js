import MiniSearch from 'minisearch'
import { wikiSearchOptions } from '../data/wiki-search.js'

function cloneSerializableSearchOptions(searchOptions) {
  if (!searchOptions || typeof searchOptions !== 'object') return {}
  const result = {}
  for (const [key, value] of Object.entries(searchOptions)) {
    if (typeof value === 'function' || value === undefined) continue
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      result[key] = cloneSerializableSearchOptions(value)
    } else {
      result[key] = value
    }
  }
  return result
}

function defaultCreateWorker() {
  if (typeof Worker === 'undefined') return null
  return new Worker(new URL('./wiki-search-worker.js', import.meta.url), {
    type: 'module',
  })
}

function defaultLoadFallback(indexJson, options) {
  return MiniSearch.loadJSON(indexJson, {
    ...wikiSearchOptions.options,
    ...options,
  })
}

export function createWikiSearchBridge({
  createWorker = defaultCreateWorker,
  loadFallback = defaultLoadFallback,
} = {}) {
  let worker = null
  let workerDisabled = false
  let disposed = false
  let nextMessageId = 0
  let latestSearchId = 0
  let currentIndexJson = null
  let currentOptions = null
  let fallbackIndex = null
  const pending = new Map()

  function rejectAllPending(reason) {
    for (const entry of pending.values()) {
      entry.reject(reason)
    }
    pending.clear()
  }

  function terminateWorker(reason) {
    if (worker) {
      try {
        worker.terminate?.()
      } catch {
        // Ignore termination errors from already-closed workers.
      }
      worker = null
    }
    if (reason) {
      rejectAllPending(reason)
    }
  }

  function disableWorker(reason) {
    workerDisabled = true
    terminateWorker(reason)
  }

  function ensureWorker() {
    if (workerDisabled || disposed) return null
    if (worker) return worker

    try {
      const instance = createWorker()
      if (!instance) {
        workerDisabled = true
        return null
      }

      const onMessage = (event) => {
        const data = event?.data
        if (!data || typeof data !== 'object') return
        const entry = pending.get(data.id)
        if (!entry) return
        pending.delete(data.id)
        if (data.type === 'error') {
          entry.reject(new Error(data.message || 'Search worker error'))
        } else {
          entry.resolve(data)
        }
      }

      const onError = (event) => {
        const message = event?.message || 'Search worker failed'
        disableWorker(new Error(message))
      }

      if (typeof instance.addEventListener === 'function') {
        instance.addEventListener('message', onMessage)
        instance.addEventListener('error', onError)
      } else {
        instance.onmessage = onMessage
        instance.onerror = onError
      }

      worker = instance
      return worker
    } catch (error) {
      disableWorker(error instanceof Error ? error : new Error(String(error)))
      return null
    }
  }

  function postRequest(payload) {
    const activeWorker = ensureWorker()
    if (!activeWorker) {
      return Promise.reject(new Error('Search worker unavailable'))
    }
    const id = ++nextMessageId
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject })
      try {
        activeWorker.postMessage({ ...payload, id })
      } catch (error) {
        pending.delete(id)
        const err = error instanceof Error ? error : new Error(String(error))
        disableWorker(err)
        reject(err)
      }
    })
  }

  function ensureFallbackIndex() {
    if (!fallbackIndex && currentIndexJson) {
      fallbackIndex = loadFallback(currentIndexJson, currentOptions)
    }
    return fallbackIndex
  }

  function searchFallback(query, limit) {
    const index = ensureFallbackIndex()
    if (!index || !query) return []
    return index.search(query).slice(0, limit)
  }

  async function loadIndex(indexJson, options) {
    currentIndexJson = indexJson
    currentOptions = options
    fallbackIndex = null

    if (disposed || !indexJson) {
      return {
        async search() {
          return []
        },
      }
    }

    const searchOptions = cloneSerializableSearchOptions(options?.searchOptions)
    let usingWorker = false

    if (!workerDisabled && ensureWorker()) {
      try {
        await postRequest({ type: 'init', indexJson, searchOptions })
        usingWorker = true
      } catch {
        disableWorker(new Error('Search worker initialization failed'))
      }
    }

    if (!usingWorker && !disposed) {
      ensureFallbackIndex()
    }

    return {
      async search(query, limit = 16) {
        const requestId = ++latestSearchId
        if (disposed) return null
        if (!query) return requestId === latestSearchId ? [] : null

        if (!workerDisabled && worker) {
          try {
            const response = await postRequest({ type: 'search', query, limit })
            if (disposed || requestId !== latestSearchId) {
              return null
            }
            return response.results
          } catch {
            disableWorker(new Error('Search worker query failed'))
            if (disposed || requestId !== latestSearchId) {
              return null
            }
            return searchFallback(query, limit)
          }
        }

        if (disposed || requestId !== latestSearchId) {
          return null
        }
        return searchFallback(query, limit)
      },
    }
  }

  function dispose() {
    disposed = true
    fallbackIndex = null
    terminateWorker(new Error('Search bridge disposed'))
  }

  return {
    loadIndex,
    dispose,
    isUsingWorker: () => !workerDisabled && worker !== null,
  }
}
