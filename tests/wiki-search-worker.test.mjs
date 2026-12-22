import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import MiniSearch from 'minisearch'
import { wikiSearchOptions } from '../.vitepress/data/wiki-search.js'
import { createSearchWorkerHandler } from '../.vitepress/theme/wiki-search-worker.js'
import { createWikiSearchBridge } from '../.vitepress/theme/wiki-search-client.js'
import { deferSearchIndex } from '../scripts/defer-search-index.mjs'

function buildSerializedIndex(documents) {
  const options = {
    fields: ['title', 'titles', 'text'],
    storeFields: ['title', 'titles'],
    ...wikiSearchOptions.options,
    searchOptions: {
      fuzzy: 0.2,
      prefix: true,
      boost: { title: 4, text: 2, titles: 1 },
      ...wikiSearchOptions.searchOptions,
    },
  }
  const index = new MiniSearch(options)
  index.addAll(documents)
  return { json: JSON.stringify(index), options }
}

function createInMemoryWorker() {
  const listeners = { message: [], error: [] }
  let terminated = false
  const handleMessage = createSearchWorkerHandler((payload) => {
    if (terminated) return
    queueMicrotask(() => {
      if (terminated) return
      for (const listener of listeners.message) {
        listener({ data: structuredClone(payload) })
      }
    })
  })

  return {
    addEventListener(type, listener) {
      listeners[type]?.push(listener)
    },
    postMessage(payload) {
      if (terminated) return
      handleMessage(structuredClone(payload))
    },
    terminate() {
      terminated = true
    },
    get terminated() {
      return terminated
    },
  }
}

test('worker bridge produces identical Chinese, mixed-script, and skill-tree results as main thread', async () => {
  const skillId = 'mem_skill_soul_lock_3'
  const { json, options } = buildSerializedIndex([
    { id: 'soul', title: '灵魂回声', text: '鬼火命中敌方目标后可能生成影子。' },
    { id: 'armor', title: 'W.A.R.B.I.S. 盔甲', text: '恢复能力 repair。' },
    { id: `/mechanics/skills_desc/${skillId}.html#灵魂池峰值`, title: '灵魂池峰值', titles: ['四象离魂 · 觉醒条件'], text: '需要灵魂池达到 150 点。' },
  ])

  const mainThread = MiniSearch.loadJSON(json, options)
  const worker = createInMemoryWorker()
  const bridge = createWikiSearchBridge({ createWorker: () => worker })

  const handle = await bridge.loadIndex(json, options)
  assert.equal(bridge.isUsingWorker(), true)

  for (const query of ['魂回', '声', '盔甲 W.A.R', 'repaur', '峰值']) {
    const workerResults = await handle.search(query, 16)
    const expected = mainThread.search(query).slice(0, 16)
    assert.deepEqual(workerResults, expected, `mismatch for query: ${query}`)
  }

  assert.deepEqual(await handle.search('', 16), [])
  bridge.dispose()
  assert.equal(worker.terminated, true)
})

test('worker bridge discards stale out-of-order responses using monotonic request IDs', async () => {
  const listeners = { message: [], error: [] }
  const queuedSearchMessages = []

  const delayedWorker = {
    addEventListener(type, listener) {
      listeners[type]?.push(listener)
    },
    postMessage(payload) {
      if (payload.type === 'init') {
        queueMicrotask(() => {
          for (const listener of listeners.message) {
            listener({ data: { type: 'init-ok', id: payload.id } })
          }
        })
        return
      }
      if (payload.type === 'search') {
        queuedSearchMessages.push(payload)
      }
    },
    terminate() {},
  }

  const bridge = createWikiSearchBridge({ createWorker: () => delayedWorker })
  const handle = await bridge.loadIndex('{}', {})

  const firstPromise = handle.search('灵', 16)
  const secondPromise = handle.search('灵魂回声', 16)

  assert.equal(queuedSearchMessages.length, 2)
  assert.ok(queuedSearchMessages[1].id > queuedSearchMessages[0].id)

  // Deliver second response first, then first response out of order.
  for (const listener of listeners.message) {
    listener({
      data: {
        type: 'search-result',
        id: queuedSearchMessages[1].id,
        results: [{ id: 'soul-echo', title: '灵魂回声', titles: [] }],
      },
    })
  }
  for (const listener of listeners.message) {
    listener({
      data: {
        type: 'search-result',
        id: queuedSearchMessages[0].id,
        results: [{ id: 'stale-soul', title: '灵魂光环', titles: [] }],
      },
    })
  }

  const [firstResult, secondResult] = await Promise.all([firstPromise, secondPromise])
  assert.equal(firstResult, null)
  assert.deepEqual(secondResult, [{ id: 'soul-echo', title: '灵魂回声', titles: [] }])
  bridge.dispose()
})

test('worker bridge falls back to main-thread MiniSearch when Worker is unavailable or fails', async () => {
  const { json, options } = buildSerializedIndex([
    { id: 'soul', title: '灵魂回声', text: '鬼火命中敌方目标后可能生成影子。' },
  ])

  // 1. Worker unavailable (e.g. typeof Worker === 'undefined')
  {
    const bridge = createWikiSearchBridge({ createWorker: () => null })
    const handle = await bridge.loadIndex(json, options)
    assert.equal(bridge.isUsingWorker(), false)
    const results = await handle.search('魂回', 16)
    assert.equal(results.at(0)?.id, 'soul')
    bridge.dispose()
  }

  // 2. Worker constructor throws synchronously
  {
    const bridge = createWikiSearchBridge({
      createWorker: () => {
        throw new Error('CSP blocked worker')
      },
    })
    const handle = await bridge.loadIndex(json, options)
    assert.equal(bridge.isUsingWorker(), false)
    const results = await handle.search('回声', 16)
    assert.equal(results.at(0)?.id, 'soul')
    bridge.dispose()
  }

  // 3. Worker emits error during init
  {
    const listeners = { message: [], error: [] }
    let terminated = false
    const failingWorker = {
      addEventListener(type, listener) {
        listeners[type]?.push(listener)
      },
      postMessage() {
        queueMicrotask(() => {
          for (const listener of listeners.error) {
            listener({ message: 'Failed to fetch worker script' })
          }
        })
      },
      terminate() {
        terminated = true
      },
    }
    const bridge = createWikiSearchBridge({ createWorker: () => failingWorker })
    const handle = await bridge.loadIndex(json, options)
    assert.equal(bridge.isUsingWorker(), false)
    assert.equal(terminated, true)
    const results = await handle.search('鬼火', 16)
    assert.equal(results.at(0)?.id, 'soul')
    bridge.dispose()
  }

  // 4. Worker fails mid-search after successful init
  {
    const listeners = { message: [], error: [] }
    const flakyWorker = {
      addEventListener(type, listener) {
        listeners[type]?.push(listener)
      },
      postMessage(payload) {
        queueMicrotask(() => {
          if (payload.type === 'init') {
            for (const listener of listeners.message) {
              listener({ data: { type: 'init-ok', id: payload.id } })
            }
          } else if (payload.type === 'search') {
            for (const listener of listeners.error) {
              listener({ message: 'Worker crashed' })
            }
          }
        })
      },
      terminate() {},
    }
    const bridge = createWikiSearchBridge({ createWorker: () => flakyWorker })
    const handle = await bridge.loadIndex(json, options)
    assert.equal(bridge.isUsingWorker(), true)
    const results = await handle.search('影子', 16)
    assert.equal(bridge.isUsingWorker(), false)
    assert.equal(results.at(0)?.id, 'soul')
    bridge.dispose()
  }
})

test('worker bridge supports locale switching with distinct handles', async () => {
  const zh = buildSerializedIndex([
    { id: '/mechanics/shadowmem.html#soul', title: '灵魂回声', text: '鬼火生成影子。' },
  ])
  const en = buildSerializedIndex([
    { id: '/en/mechanics/shadowmem.html#soul', title: 'Soul Echo', text: 'Ghost fire spawns shadows.' },
  ])

  const bridge = createWikiSearchBridge({ createWorker: () => createInMemoryWorker() })
  const zhHandle = await bridge.loadIndex(zh.json, zh.options)
  assert.equal((await zhHandle.search('灵魂', 16)).at(0)?.id, '/mechanics/shadowmem.html#soul')

  const enHandle = await bridge.loadIndex(en.json, en.options)
  assert.notEqual(zhHandle, enHandle)
  assert.equal((await enHandle.search('Soul Echo', 16)).at(0)?.id, '/en/mechanics/shadowmem.html#soul')
  assert.deepEqual(await enHandle.search('灵魂', 16), [])
  bridge.dispose()
})

test('deferSearchIndex patches stock VPLocalSearchBox.vue and fails safe on unexpected markup', () => {
  const plugin = deferSearchIndex()
  const vpPath = fileURLToPath(
    new URL('../node_modules/vitepress/dist/client/theme-default/components/VPLocalSearchBox.vue', import.meta.url)
  )
  const stockSource = readFileSync(vpPath, 'utf8')

  const warnings = []
  const ctx = { warn: (msg) => warnings.push(msg) }
  const transformed = plugin.transform.call(ctx, stockSource, vpPath)

  assert.equal(warnings.length, 0)
  assert.equal(typeof transformed, 'string')
  assert.match(transformed, /createWikiSearchBridge/)
  assert.match(transformed, /searchBridge\.loadIndex/)
  assert.match(transformed, /searchBridge\.dispose\(\)/)
  assert.match(transformed, /latestSearchRequestId/)
  assert.doesNotMatch(transformed, /MiniSearch\.loadJSON<Result>/)

  // Fail-safe check when markup changes
  const fallbackWarnings = []
  const fallbackResult = plugin.transform.call(
    { warn: (msg) => fallbackWarnings.push(msg) },
    '<script setup>const changed = true</script>',
    vpPath
  )
  assert.equal(fallbackResult, undefined)
  assert.equal(fallbackWarnings.length, 1)
})

test('CSP-stripped options still preserve Chinese fallback search and SSR closeBundle strips function options', async () => {
  const { json } = buildSerializedIndex([
    { id: 'soul', title: '灵魂回声', text: '灵魂回响可在暗影与鬼火之间传递。' },
  ])
  // Simulate window.__VP_SITE_DATA__ after SSR closeBundle strips miniSearchConfig.options
  const strippedOptions = {
    fields: ['title', 'titles', 'text'],
    storeFields: ['title', 'titles'],
    searchOptions: { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2, titles: 1 } },
  }
  const bridge = createWikiSearchBridge({ createWorker: () => null })
  const handle = await bridge.loadIndex(json, strippedOptions)
  const results = await handle.search('魂回', 16)
  assert.equal(results.at(0)?.id, 'soul')
  bridge.dispose()

  const configCopy = { ...wikiSearchOptions }
  const plugin = deferSearchIndex(configCopy)
  plugin.configResolved({ command: 'build', build: { ssr: false } })
  plugin.closeBundle()
  assert.ok(configCopy.options, 'client build must keep miniSearchConfig.options for SSR indexing')

  plugin.configResolved({ command: 'build', build: { ssr: true } })
  plugin.closeBundle()
  assert.equal(configCopy.options, undefined, 'SSR closeBundle must strip miniSearchConfig.options before HTML emit')
})
