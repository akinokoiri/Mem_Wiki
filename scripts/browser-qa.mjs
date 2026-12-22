import { execFile } from 'node:child_process'
import { mkdir, mkdtemp, realpath, writeFile, access } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { parseArgs, promisify } from 'node:util'
import path from 'node:path'
import { startWikiPreview } from './preview.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const defaultPages = ['/', '/mechanics/quick-start.html', '/mechanics/skilltree.html', '/en/mechanics/skilltree.html']
const viewports = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
]
const themes = ['light', 'dark']

async function agentKingEndpoint() {
  const command = process.platform === 'win32'
    ? [process.env.ComSpec || 'cmd.exe', ['/d', '/c', 'ab.cmd', 'ensure', '--json']]
    : ['ab', ['ensure', '--json']]
  try {
    const { stdout } = await promisify(execFile)(...command, { timeout: 30_000, windowsHide: true })
    const endpoint = new URL(JSON.parse(stdout).cdpWsUrl)
    if (endpoint.protocol === 'ws:' && ['127.0.0.1', '[::1]', 'localhost'].includes(endpoint.hostname)
      && endpoint.pathname.startsWith('/devtools/browser/')) return endpoint
  } catch {
    throw new Error('Agent King could not start or verify CDP. Run ab ensure in your local shell.')
  }
  throw new Error('ab ensure did not return a local browser endpoint.')
}

async function connect(endpoint) {
  const socket = new WebSocket(endpoint)
  const pending = new Map()
  let id = 0
  socket.addEventListener('message', event => {
    const response = JSON.parse(event.data)
    const request = pending.get(response.id)
    if (!request) return
    if (response.error) request.reject(new Error(response.error.message))
    else request.resolve(response.result)
  })
  const disconnected = () => {
    for (const request of pending.values()) request.reject(new Error('Agent King CDP disconnected.'))
  }
  socket.addEventListener('close', disconnected)
  socket.addEventListener('error', disconnected)
  try {
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Timed out connecting to Agent King CDP.')), 5000)
      socket.addEventListener('open', () => { clearTimeout(timeout); resolve() }, { once: true })
      socket.addEventListener('error', () => { clearTimeout(timeout); reject(new Error('Could not connect to Agent King CDP.')) }, { once: true })
    })
  } catch (error) {
    socket.close()
    throw error
  }
  return {
    close: () => socket.close(),
    async send(method, params = {}, sessionId) {
      const requestId = ++id
      let timeout
      try {
        return await new Promise((resolve, reject) => {
          pending.set(requestId, { resolve, reject })
          timeout = setTimeout(() => reject(new Error(method + ' timed out.')), 5000)
          socket.send(JSON.stringify({ id: requestId, method, params, sessionId }))
        })
      } finally {
        clearTimeout(timeout)
        pending.delete(requestId)
      }
    },
  }
}

function normalizeRoute(route) {
  return route.replace(/(?:\/index)?\.html$/, '').replace(/\/$/, '') || '/'
}

function isSkillTreeRoute(route) {
  return /^\/(?:en\/)?mechanics\/skilltree$/.test(normalizeRoute(route))
}

async function pressKey(send, { key, code, keyCode, text, modifiers = 0 }) {
  const base = { key, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode, modifiers }
  await send('Input.dispatchKeyEvent', text ? { type: 'keyDown', ...base, text, unmodifiedText: text } : { type: 'rawKeyDown', ...base })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base })
}

function skillTreeKeyboardState() {
  const active = document.activeElement
  const current = document.querySelector('button.skill-node[aria-current="true"]')
  return {
    selectedId: current?.dataset.skillId ?? null,
    hasClearBtn: Boolean(document.querySelector('button.tree-clear-btn')),
    activeTag: active?.tagName ?? null,
    activeClass: active?.className ?? '',
    activeSkillId: active?.dataset?.skillId ?? null,
  }
}

async function waitForKeyboardState(send, predicate, description, timeoutMs) {
  const deadline = Date.now() + timeoutMs
  let last
  do {
    const { result } = await send('Runtime.evaluate', { expression: '(' + skillTreeKeyboardState + ')()', returnByValue: true })
    last = result.value
    if (last && predicate(last)) return { state: last }
    if (Date.now() >= deadline) {
      return {
        error: `${description} (active=${last?.activeTag}${last?.activeClass ? '.' + last.activeClass : ''}, skill=${last?.activeSkillId}, selected=${last?.selectedId}, clearBtn=${last?.hasClearBtn})`,
      }
    }
    await delay(25)
  } while (true)
}

export async function checkSkillTreeKeyboard(send, timeoutMs = 5_000) {
  const { result: initResult } = await send('Runtime.evaluate', {
    expression: `(() => {
      const nodes = [...document.querySelectorAll('button.skill-node')]
      const target = nodes[1]
      if (!target || !target.dataset.skillId) return null
      target.focus()
      return target.dataset.skillId
    })()`,
    returnByValue: true,
  })
  const targetId = initResult?.value
  if (!targetId) return { error: 'could not focus a non-first skill node with data-skill-id' }

  const enterKey = { key: 'Enter', code: 'Enter', keyCode: 13, text: '\r' }
  const shiftTabKey = { key: 'Tab', code: 'Tab', keyCode: 9, modifiers: 8 }
  const escapeKey = { key: 'Escape', code: 'Escape', keyCode: 27 }

  // 1. Enter selects the focused skill node and reveals the clear-selection button.
  await pressKey(send, enterKey)
  let check = await waitForKeyboardState(send, s => s.selectedId === targetId && s.hasClearBtn, 'Enter did not select skill node', timeoutMs)
  if (check.error) return check

  // 2. Shift+Tab reaches the clear-selection button, and Enter restores focus to the selected node.
  let reachedClear = false
  for (let step = 0; step < 6; step++) {
    await pressKey(send, shiftTabKey)
    const { result } = await send('Runtime.evaluate', { expression: '(' + skillTreeKeyboardState + ')()', returnByValue: true })
    if (result?.value?.activeClass?.split(/\s+/).includes('tree-clear-btn')) {
      reachedClear = true
      break
    }
  }
  if (!reachedClear) return { error: 'Shift+Tab did not reach .tree-clear-btn' }

  await pressKey(send, enterKey)
  check = await waitForKeyboardState(
    send,
    s => !s.hasClearBtn && s.selectedId === null && s.activeSkillId === targetId,
    'Enter on clear-selection button did not restore focus to the selected skill node',
    timeoutMs,
  )
  if (check.error) return check

  // 3. Re-select with Enter, then Escape on the skill node clears selection while keeping focus.
  await pressKey(send, enterKey)
  check = await waitForKeyboardState(send, s => s.selectedId === targetId && s.hasClearBtn, 'Enter did not re-select skill node', timeoutMs)
  if (check.error) return check

  await pressKey(send, escapeKey)
  check = await waitForKeyboardState(
    send,
    s => !s.hasClearBtn && s.selectedId === null && s.activeSkillId === targetId,
    'Escape on skill node did not preserve focus',
    timeoutMs,
  )
  if (check.error) return check

  // 4. Re-select, Shift+Tab to clear button, then Escape also restores focus to the selected node.
  await pressKey(send, enterKey)
  check = await waitForKeyboardState(send, s => s.selectedId === targetId && s.hasClearBtn, 'Enter did not select skill node before Escape-on-clear check', timeoutMs)
  if (check.error) return check

  reachedClear = false
  for (let step = 0; step < 6; step++) {
    await pressKey(send, shiftTabKey)
    const { result } = await send('Runtime.evaluate', { expression: '(' + skillTreeKeyboardState + ')()', returnByValue: true })
    if (result?.value?.activeClass?.split(/\s+/).includes('tree-clear-btn')) {
      reachedClear = true
      break
    }
  }
  if (!reachedClear) return { error: 'Shift+Tab did not reach .tree-clear-btn before Escape check' }

  await pressKey(send, escapeKey)
  check = await waitForKeyboardState(
    send,
    s => !s.hasClearBtn && s.selectedId === null && s.activeSkillId === targetId,
    'Escape on clear-selection button did not restore focus to the selected skill node',
    timeoutMs,
  )
  if (check.error) return check

  return { targetId }
}

function pageState() {
  const html = document.documentElement
  const heading = document.querySelector('#app .vp-doc h1, #app h1.mem-stage-title')
  return {
    url: location.href,
    mounted: Boolean(document.querySelector('#app')?.__vue_app__),
    heading: Boolean(heading?.getClientRects().length),
    notFound: Boolean(document.querySelector('#app .NotFound')),
    loaded: document.readyState === 'complete' && document.fonts.status === 'loaded',
    lang: html.lang,
    theme: html.classList.contains('dark') ? 'dark' : 'light',
    media: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    width: html.clientWidth,
    visualWidth: innerWidth,
    visualHeight: innerHeight,
    scrollWidth: Math.max(html.scrollWidth, document.body?.scrollWidth ?? 0),
  }
}

export function checkPage(state, expectedUrl, viewport, theme) {
  if (!state || state.url === 'about:blank') return { waiting: 'document' }
  const url = new URL(state.url)
  if (url.origin !== expectedUrl.origin || normalizeRoute(url.pathname) !== normalizeRoute(expectedUrl.pathname)
    || url.search || url.hash) return { error: 'wrong route (' + url.pathname + ')' }
  if (state.notFound) return { error: 'VitePress 404' }
  if (!state.mounted || !state.heading || !state.loaded) return { waiting: 'Vue mount, page heading, document or fonts' }
  const expectedLang = /^\/en(?:\/|\.html$|$)/.test(expectedUrl.pathname) ? 'en-US' : 'zh-CN'
  if (state.lang !== expectedLang) return { error: 'language ' + state.lang + ', expected ' + expectedLang }
  if (state.theme !== theme || state.media !== theme) return { error: 'theme ' + state.theme + ' / media ' + state.media + ', expected ' + theme }
  const overflow = state.scrollWidth - state.width
  if (overflow > 1) return { error: 'horizontal overflow ' + overflow + 'px (' + state.scrollWidth + ' / ' + state.width + 'px)' }
  if (state.visualWidth !== viewport.width || state.visualHeight !== viewport.height) {
    return { error: 'viewport ' + state.visualWidth + '×' + state.visualHeight + ', expected ' + viewport.width + '×' + viewport.height }
  }
  return { width: state.width, scrollWidth: state.scrollWidth }
}

async function inspectPage(send, url, viewport, theme, timeoutMs) {
  const deadline = Date.now() + timeoutMs
  do {
    const { result } = await send('Runtime.evaluate', { expression: '(' + pageState + ')()', returnByValue: true })
    const state = checkPage(result.value, url, viewport, theme)
    if (!state.waiting) return state
    if (Date.now() >= deadline) return { error: 'not ready: ' + state.waiting }
    await delay(100)
  } while (true)
}

async function screenshotDirectory() {
  const project = await realpath(root)
  const scratch = path.join(project, 'scratch')
  await mkdir(scratch, { recursive: true })
  if (await realpath(scratch) !== scratch) throw new Error('scratch must be a directory inside the repository.')
  return mkdtemp(path.join(scratch, 'browser-qa-'))
}

export async function runCase(send, { url, viewport, theme, timeoutMs, saveScreenshot, screenshots }) {
  let state
  let navigated = false
  try {
    await send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width, height: viewport.height, deviceScaleFactor: 1, mobile: viewport.mobile,
    })
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] })
    const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(timeoutMs) })
    await response.body?.cancel()
    if (response.status >= 300 && response.status < 400) return { error: 'unexpected HTTP redirect ' + response.status }
    // Clear the previous document so polling or a screenshot cannot read its state.
    await send('Page.navigate', { url: 'about:blank' })
    const { errorText } = await send('Page.navigate', { url: url.href })
    if (errorText) return { error: 'navigation failed (' + errorText + ', HTTP ' + response.status + ')' }
    navigated = true
    state = response.ok ? await inspectPage(send, url, viewport, theme, timeoutMs) : { error: 'HTTP ' + response.status }
  } catch (error) {
    state = { error: error.message }
  }
  if (navigated && (screenshots || state.error)) {
    try {
      state.screenshot = await saveScreenshot()
    } catch (error) {
      state.error = [state.error, 'screenshot failed (' + error.message + ')'].filter(Boolean).join('; ')
    }
  }
  return state
}

export async function runBrowserQa({ pages = defaultPages, screenshots = false, outDir = '.vitepress/dist', timeoutMs = 10_000 } = {}) {
  for (const page of pages) {
    if (!/^\/(?:[\w-]+\/)*(?:[\w-]+(?:\.html)?)?$/.test(page)) throw new Error('Use a local route such as /mechanics/skilltree.html.')
  }
  await access(path.resolve(root, outDir, 'index.html')).catch(() => {
    throw new Error('Build the wiki first with npm run docs:build.')
  })
  const browser = await connect(await agentKingEndpoint())
  let context
  let preview
  let folder
  let passed = 0
  let failed = 0
  let index = 0
  try {
    // CDP disposes this isolated context if this process loses its connection.
    context = (await browser.send('Target.createBrowserContext', { disposeOnDetach: true })).browserContextId
    const { targetId } = await browser.send('Target.createTarget', { browserContextId: context, url: 'about:blank', background: true })
    const { sessionId } = await browser.send('Target.attachToTarget', { targetId, flatten: true })
    const send = (method, params) => browser.send(method, params, sessionId)
    preview = (await startWikiPreview({ outDir, port: 0 })).httpServer
    const origin = 'http://127.0.0.1:' + preview.address().port
    for (const page of pages) {
      for (const viewport of viewports) {
        for (const theme of themes) {
          index++
          const saveScreenshot = async () => {
            folder ??= await screenshotDirectory()
            const file = path.join(folder, index + '-' + viewport.name + '-' + theme + '.png')
            const { data } = await send('Page.captureScreenshot', { format: 'png', fromSurface: true })
            await writeFile(file, Buffer.from(data, 'base64'), { flag: 'wx' })
            return path.relative(root, file)
          }
          const state = await runCase(send, { url: new URL(page, origin), viewport, theme, timeoutMs, saveScreenshot, screenshots })
          const label = page + ' ' + viewport.name + '/' + theme
          if (state.error) {
            failed++
            console.error('FAIL ' + label + ' — ' + state.error + (state.screenshot ? ' — ' + state.screenshot : ''))
          } else {
            passed++
            if (state.screenshot) console.log('PASS ' + label + ' — ' + state.width + '/' + state.scrollWidth + 'px — ' + state.screenshot)
            if (viewport.name === 'desktop' && theme === 'light' && isSkillTreeRoute(page)) {
              const kb = await checkSkillTreeKeyboard(send, timeoutMs)
              if (kb.error) {
                failed++
                let shot = ''
                try { shot = ' — ' + await saveScreenshot() } catch {}
                console.error('FAIL ' + page + ' keyboard — ' + kb.error + shot)
              } else {
                passed++
              }
            }
          }
        }
      }
    }
  } finally {
    try {
      if (context) await browser.send('Target.disposeBrowserContext', { browserContextId: context })
    } finally {
      browser.close()
      if (preview) {
        preview.closeAllConnections()
        await new Promise((resolve, reject) => preview.close(error => error ? reject(error) : resolve()))
      }
    }
  }
  console.log('Browser QA: ' + passed + ' passed, ' + failed + ' failed')
  return failed === 0
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const { values } = parseArgs({ options: {
      page: { type: 'string', multiple: true },
      screenshots: { type: 'boolean' },
    } })
    if (!await runBrowserQa({ pages: values.page, screenshots: values.screenshots })) process.exitCode = 1
  } catch (error) {
    console.error('Browser QA: ' + error.message)
    process.exitCode = 1
  }
}
