import test from 'node:test'
import assert from 'node:assert/strict'
import { checkPage, checkSkillTreeKeyboard, runCase } from '../scripts/browser-qa.mjs'

const url = new URL('http://127.0.0.1:4173/en/mechanics/skilltree.html')
const viewport = { width: 390, height: 844, mobile: true }
const theme = 'dark'
const readyPage = {
  url: url.href, mounted: true, heading: true, loaded: true, lang: 'en-US',
  theme, media: theme, width: 390, scrollWidth: 390, visualWidth: 390, visualHeight: 844,
}

test('ready page matches route, locale, theme and viewport', () => {
  assert.deepEqual(checkPage(readyPage, url, viewport, theme), { width: 390, scrollWidth: 390 })
  assert.match(checkPage({ ...readyPage, lang: 'zh-CN' }, url, viewport, theme).error, /language/)
  assert.match(checkPage({ ...readyPage, theme: 'light' }, url, viewport, theme).error, /theme/)
  assert.match(checkPage({ ...readyPage, visualHeight: 768 }, url, viewport, theme).error, /viewport/)
})

test('SSR markup without a Vue mount is still pending, even when it has a heading', () => {
  assert.match(checkPage({ ...readyPage, mounted: false }, url, viewport, theme).waiting, /Vue mount/)
})

test('wrong route, VitePress 404 and viewport overflow fail independently', () => {
  assert.match(checkPage({ ...readyPage, url: new URL('/other', url).href }, url, viewport, theme).error, /wrong route/)
  assert.match(checkPage({ ...readyPage, notFound: true }, url, viewport, theme).error, /404/)
  assert.match(checkPage({ ...readyPage, scrollWidth: 412 }, url, viewport, theme).error, /22px/)
})

test('a successful page takes no screenshot by default and a requested screenshot failure fails the case', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 200 }))
  const send = async method => method === 'Runtime.evaluate' ? { result: { value: readyPage } } : {}
  const saveScreenshot = t.mock.fn(async () => { throw new Error('write denied') })
  const options = { url, viewport, theme, timeoutMs: 10, saveScreenshot }

  assert.deepEqual(await runCase(send, options), { width: 390, scrollWidth: 390 })
  assert.equal(saveScreenshot.mock.callCount(), 0)
  assert.match((await runCase(send, { ...options, screenshots: true })).error, /screenshot failed \(write denied\)/)
  assert.equal(saveScreenshot.mock.callCount(), 1)
})

test('HTTP 404 and readiness timeout fail and request diagnostic screenshots', async t => {
  const send = async method => method === 'Runtime.evaluate'
    ? { result: { value: { ...readyPage, mounted: false } } }
    : {}
  const saveScreenshot = t.mock.fn(async () => 'scratch/browser-qa-test/example.png')
  const options = { url, viewport, theme, timeoutMs: 1, saveScreenshot }
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 404 }))
  const missing = await runCase(send, options)
  assert.equal(missing.error, 'HTTP 404')
  assert.match(missing.screenshot, /^scratch\//)

  fetch.mock.mockImplementation(async () => new Response(null, { status: 200 }))
  const pending = await runCase(send, options)
  assert.match(pending.error, /not ready/)
  assert.match(pending.screenshot, /^scratch\//)
  assert.equal(saveScreenshot.mock.callCount(), 2)
})

test('checkSkillTreeKeyboard verifies Enter/Escape focus restoration and catches focus drop to BODY', async () => {
  const runFake = (restoreFocus) => {
    const targetId = 'mem_skill_soul_fire_2'
    let selectedId = null
    let active = 'node'
    return async (method, params) => {
      if (method === 'Runtime.evaluate') {
        if (params.expression.includes('querySelectorAll')) return { result: { value: targetId } }
        return {
          result: {
            value: {
              selectedId,
              hasClearBtn: selectedId !== null,
              activeTag: active === 'body' ? 'BODY' : 'BUTTON',
              activeClass: active === 'clear' ? 'tree-clear-btn' : active === 'node' ? 'skill-node' : '',
              activeSkillId: active === 'node' ? targetId : null,
            },
          },
        }
      }
      if (method === 'Input.dispatchKeyEvent' && (params.type === 'keyDown' || params.type === 'rawKeyDown')) {
        if (params.key === 'Tab' && params.modifiers === 8) active = 'clear'
        else if (params.key === 'Enter') {
          if (active === 'node') selectedId = targetId
          else if (active === 'clear') {
            selectedId = null
            active = restoreFocus ? 'node' : 'body'
          }
        } else if (params.key === 'Escape') {
          selectedId = null
          if (active === 'clear') active = restoreFocus ? 'node' : 'body'
        }
      }
      return {}
    }
  }

  assert.deepEqual(await checkSkillTreeKeyboard(runFake(true), 100), { targetId: 'mem_skill_soul_fire_2' })
  const broken = await checkSkillTreeKeyboard(runFake(false), 60)
  assert.match(broken.error, /Enter on clear-selection button did not restore focus/)
  assert.match(broken.error, /active=BODY/)
})
