import { execFile } from 'node:child_process'
import { mkdir, mkdtemp, realpath, writeFile, access } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { parseArgs, promisify } from 'node:util'
import path from 'node:path'
import { startWikiPreview } from './preview.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const defaultPages = ['/', '/mechanics/quick-start.html', '/mechanics/core.html', '/mechanics/skilltree.html', '/en/mechanics/skilltree.html']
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

function isCoreMechanicsRoute(route) {
  return /^\/(?:en\/)?mechanics\/core$/.test(normalizeRoute(route))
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

function termPreviewState() {
  const panel = document.getElementById('term-preview-panel')
  const active = document.activeElement
  const closeBtn = panel?.querySelector('.term-preview-heading button') ?? null
  const detailLink = panel?.querySelector('a[href]') ?? null
  const expanded = document.querySelector('[data-term-preview][aria-expanded="true"]')
  return {
    open: Boolean(panel),
    role: panel?.getAttribute('role') ?? null,
    labelledBy: panel?.getAttribute('aria-labelledby') ?? null,
    placement: panel?.dataset?.placement ?? null,
    expandedTerm: expanded?.dataset?.termPreview ?? null,
    expandedTag: expanded?.tagName ?? null,
    expandedControls: expanded?.getAttribute('aria-controls') ?? null,
    activeTag: active?.tagName ?? null,
    activeTerm: active?.dataset?.termPreview ?? null,
    activeInPanel: Boolean(panel && active && panel.contains(active)),
    activeIsPanel: active === panel,
    activeIsClose: active === closeBtn,
    activeIsDetail: active === detailLink,
  }
}

async function waitForTermPreviewState(send, predicate, description, timeoutMs) {
  const deadline = Date.now() + timeoutMs
  let last
  do {
    const { result } = await send('Runtime.evaluate', { expression: '(' + termPreviewState + ')()', returnByValue: true })
    last = result.value
    if (last && predicate(last)) return { state: last }
    if (Date.now() >= deadline) {
      return {
        error: `${description} (open=${last?.open}, active=${last?.activeTag}, inPanel=${last?.activeInPanel}, isClose=${last?.activeIsClose}, isDetail=${last?.activeIsDetail}, term=${last?.activeTerm})`,
      }
    }
    await delay(25)
  } while (true)
}

export async function checkTermPreviewAccessibility(send, timeoutMs = 5_000) {
  await send('Emulation.setFocusEmulationEnabled', { enabled: true })
  // 1. Verify no roleless <span data-term-preview> triggers exist and find a linked trigger + next tabbable element.
  const { result: auditResult } = await send('Runtime.evaluate', {
    expression: `(() => {
      const spans = document.querySelectorAll('span[data-term-preview]').length
      const buttons = [...document.querySelectorAll('button[data-term-preview]')]
      const invalidButtons = buttons.filter(b => b.getAttribute('type') !== 'button' || b.getAttribute('aria-expanded') !== 'false').length
      const links = [...document.querySelectorAll('.vp-doc a[data-term-preview]')]
      const target = links.find(a => {
        if (a.closest('details:not([open])')) return false
        try {
          const url = new URL(a.href, location.href)
          return url.origin === location.origin && url.pathname !== location.pathname
        } catch { return false }
      }) || links[0]
      if (!target) return { error: 'no linked [data-term-preview] trigger found' }
      target.scrollIntoView({ block: 'center' })
      target.focus()
      return {
        spans,
        buttonCount: buttons.length,
        invalidButtons,
        targetTerm: target.dataset.termPreview,
      }
    })()`,
    returnByValue: true,
  })
  const audit = auditResult?.value
  if (!audit || audit.error) return { error: audit?.error || 'failed to inspect term preview triggers' }
  if (audit.spans > 0) return { error: `found ${audit.spans} roleless <span data-term-preview> triggers` }
  if (audit.invalidButtons > 0) return { error: `found ${audit.invalidButtons} non-link button triggers missing type="button" or aria-expanded="false"` }

  const tabKey = { key: 'Tab', code: 'Tab', keyCode: 9 }
  const shiftTabKey = { key: 'Tab', code: 'Tab', keyCode: 9, modifiers: 8 }
  const escapeKey = { key: 'Escape', code: 'Escape', keyCode: 27 }
  const enterKey = { key: 'Enter', code: 'Enter', keyCode: 13, text: '\r' }

  // 2. Focus on linked trigger opens dialog with ARIA attributes without stealing focus.
  let check = await waitForTermPreviewState(
    send,
    s => s.open && s.role === 'dialog' && s.labelledBy === 'term-preview-title'
      && s.expandedControls === 'term-preview-panel' && !s.activeInPanel && s.activeTerm === audit.targetTerm,
    'focusing linked term did not open dialog with expected ARIA without stealing focus',
    timeoutMs,
  )
  if (check.error) return check

  // 3. Tab moves to close button, Shift+Tab returns to trigger, Tab -> close -> Tab -> detail link -> Tab -> closes and moves to next article element.
  await pressKey(send, tabKey)
  check = await waitForTermPreviewState(send, s => s.open && s.activeIsClose, 'Tab from trigger did not focus dialog close button', timeoutMs)
  if (check.error) return check

  await pressKey(send, shiftTabKey)
  check = await waitForTermPreviewState(send, s => s.open && !s.activeInPanel && s.activeTerm === audit.targetTerm, 'Shift+Tab from close button did not return focus to trigger', timeoutMs)
  if (check.error) return check

  await pressKey(send, tabKey)
  check = await waitForTermPreviewState(send, s => s.open && s.activeIsClose, 'second Tab from trigger did not focus dialog close button', timeoutMs)
  if (check.error) return check

  await pressKey(send, tabKey)
  check = await waitForTermPreviewState(send, s => s.open && s.activeIsDetail, 'Tab from close button did not focus detail link', timeoutMs)
  if (check.error) return check

  await pressKey(send, tabKey)
  check = await waitForTermPreviewState(
    send,
    s => (!s.open || s.expandedTerm !== audit.targetTerm) && !s.activeInPanel && s.activeTerm !== audit.targetTerm && s.activeTag !== 'BODY',
    'Tab past detail link did not close dialog and move to next element',
    timeoutMs,
  )
  if (check.error) return check

  // 4. Re-focus trigger, Tab into dialog, press Escape -> closes dialog and restores focus to trigger.
  await send('Runtime.evaluate', {
    expression: `(() => {
      const target = [...document.querySelectorAll('.vp-doc a[data-term-preview]')].find(a => a.dataset.termPreview === ${JSON.stringify(audit.targetTerm)})
      target?.focus()
    })()`,
  })
  check = await waitForTermPreviewState(send, s => s.open, 're-focusing trigger did not reopen dialog', timeoutMs)
  if (check.error) return check

  await pressKey(send, tabKey)
  check = await waitForTermPreviewState(send, s => s.open && s.activeIsClose, 'Tab into dialog before Escape failed', timeoutMs)
  if (check.error) return check

  await pressKey(send, escapeKey)
  check = await waitForTermPreviewState(
    send,
    s => !s.open && s.expandedControls === null && s.activeTerm === audit.targetTerm,
    'Escape from dialog did not close and restore focus to trigger',
    timeoutMs,
  )
  if (check.error) return check

  // 5. Non-link button trigger activation via Enter moves focus into dialog, Escape restores focus to button.
  if (audit.buttonCount > 0) {
    const { result: btnTermResult } = await send('Runtime.evaluate', {
      expression: `(() => {
        const buttons = [...document.querySelectorAll('button[data-term-preview]')]
        const btn = buttons.find(b => !b.closest('details:not([open])')) || buttons[0]
        if (!btn) return null
        let disclosure = btn.closest('details')
        while (disclosure) {
          disclosure.open = true
          disclosure = disclosure.parentElement?.closest('details')
        }
        btn.scrollIntoView({ block: 'center' })
        btn.focus()
        return btn.dataset.termPreview
      })()`,
      returnByValue: true,
    })
    const btnTerm = btnTermResult?.value
    if (btnTerm) {
      await pressKey(send, enterKey)
      check = await waitForTermPreviewState(send, s => s.open && s.activeInPanel, 'Enter on non-link button trigger did not move focus into dialog', timeoutMs)
      if (check.error) return check

      await pressKey(send, escapeKey)
      check = await waitForTermPreviewState(
        send,
        s => !s.open && s.activeTag === 'BUTTON' && s.activeTerm === btnTerm,
        'Escape from button preview did not restore focus to button trigger',
        timeoutMs,
      )
      if (check.error) return check
    }
  }

  // 6. Touch tap on a linked trigger opens dialog and moves focus into the dialog.
  await send('Runtime.evaluate', {
    expression: `(() => {
      const target = [...document.querySelectorAll('.vp-doc a[data-term-preview]')].find(a => a.dataset.termPreview === ${JSON.stringify(audit.targetTerm)})
      if (!target) return
      target.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }))
      target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, button: 0 }))
    })()`,
  })
  check = await waitForTermPreviewState(send, s => s.open && s.activeInPanel, 'touch tap on linked trigger did not move focus into dialog', timeoutMs)
  if (check.error) return check

  await pressKey(send, escapeKey)
  check = await waitForTermPreviewState(send, s => !s.open, 'Escape after touch tap did not close dialog', timeoutMs)
  if (check.error) return check

  // 7. Pointer hover persistence across the 8px gap + focusout while hovering.
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1, y: 1 })
  const { result: hoverCoordsResult } = await send('Runtime.evaluate', {
    expression: `(() => {
      document.activeElement?.blur?.()
      const target = [...document.querySelectorAll('.vp-doc a[data-term-preview]')].find(
        a => !a.closest('details:not([open])') && a.dataset.termPreview === ${JSON.stringify(audit.targetTerm)}
      )
      if (!target) return null
      target.scrollIntoView({ block: 'center' })
      const r = target.getClientRects()[0] || target.getBoundingClientRect()
      return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }
    })()`,
    returnByValue: true,
  })
  const hoverCoords = hoverCoordsResult?.value
  if (!hoverCoords) return { error: 'could not measure trigger coordinates for hover check' }

  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: hoverCoords.x, y: hoverCoords.y })
  check = await waitForTermPreviewState(send, s => s.open, 'hovering over trigger did not open dialog', timeoutMs)
  if (check.error) return check

  const { result: panelCoordsResult } = await send('Runtime.evaluate', {
    expression: `(() => {
      const panel = document.getElementById('term-preview-panel')
      if (!panel) return null
      const r = panel.getBoundingClientRect()
      return { x: Math.round(r.left + Math.min(r.width / 2, 40)), y: Math.round(r.top + 16), top: Math.round(r.top), placement: panel.dataset.placement }
    })()`,
    returnByValue: true,
  })
  const panelCoords = panelCoordsResult?.value
  if (!panelCoords) return { error: 'could not measure panel coordinates for hover bridge check' }

  // Move slowly across the 8px gap in 5 steps (60ms each = 300ms total > old 160ms timer).
  for (let i = 1; i <= 5; i++) {
    const x = Math.round(hoverCoords.x + ((panelCoords.x - hoverCoords.x) * i) / 5)
    const y = Math.round(hoverCoords.y + ((panelCoords.y - hoverCoords.y) * i) / 5)
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y })
    await delay(60)
  }
  // Fire focusout while pointer is inside panel and wait past the 280ms close delay.
  await send('Runtime.evaluate', {
    expression: `document.getElementById('term-preview-panel')?.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: document.body }))`,
  })
  await delay(340)
  check = await waitForTermPreviewState(send, s => s.open, 'dialog closed prematurely during slow hover across gap or focusout while hovered', 500)
  if (check.error) return check

  // 8. ReturnCapsule click forwarding from the dialog detail link.
  const { result: returnUrlResult } = await send('Runtime.evaluate', {
    expression: `(() => {
      sessionStorage.removeItem('mem_wiki_return_url')
      const detail = document.querySelector('#term-preview-panel a[href]')
      if (!detail) return null
      detail.click()
      return sessionStorage.getItem('mem_wiki_return_url')
    })()`,
    returnByValue: true,
  })
  if (!returnUrlResult?.value) return { error: 'clicking preview detail link did not record ReturnCapsule sessionStorage state' }

  return { targetTerm: audit.targetTerm, buttonCount: audit.buttonCount }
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
            if (viewport.name === 'desktop' && theme === 'light' && isCoreMechanicsRoute(page)) {
              const tp = await checkTermPreviewAccessibility(send, timeoutMs)
              if (tp.error) {
                failed++
                let shot = ''
                try { shot = ' — ' + await saveScreenshot() } catch {}
                console.error('FAIL ' + page + ' term-preview — ' + tp.error + shot)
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
