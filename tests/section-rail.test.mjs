import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as Vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { parse, compileScript } from '@vue/compiler-sfc'
import * as focusUtils from '../.vitepress/theme/focus-utils.js'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')

function injectImports(source) {
  return source
    .replace(
      /import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"];?/g,
      (_, names, mod) => `const {${names.replace(/\s+as\s+/g, ': ')}} = dependencies[${JSON.stringify(mod)}];`
    )
    .replace(
      /import\s+([A-Za-z_$][\w$]*)\s+from\s*['"]([^'"]+)['"];?/g,
      (_, name, mod) => `const ${name} = dependencies[${JSON.stringify(mod)}];`
    )
}

function compileSectionRail({ scrollOffset = 80 } = {}) {
  const file = '../.vitepress/theme/components/SectionRail.vue'
  const { descriptor } = parse(read(file), { filename: file })
  const script = compileScript(descriptor, {
    id: file,
    inlineTemplate: true,
    templateOptions: { compilerOptions: { hoistStatic: false } },
  })
  const MobileContents = Vue.defineComponent({
    name: 'MobileContents',
    props: { items: { type: Array, default: () => [] } },
    render: () => null,
  })
  return new Function('dependencies', injectImports(script.content).replace('export default', 'return'))({
    vue: Vue,
    './MobileContents.vue': MobileContents,
    vitepress: { getScrollOffset: () => scrollOffset },
    '../../data/locale.js': { useWikiLocale: () => ({ t: value => value }) },
    '../focus-utils.js': focusUtils,
  })
}

function createFakeDom({ stickyTop = '56px', width = 1440, height = 900, scrollHeight = 4000 } = {}) {
  const counters = {
    cloneNode: 0,
    getElementById: 0,
    qsaH3: 0,
    getComputedStyle: 0,
  }
  const resetCounters = () => {
    counters.cloneNode = 0
    counters.getElementById = 0
    counters.qsaH3 = 0
    counters.getComputedStyle = 0
  }

  let orderCounter = 0
  const byId = new Map()
  const docH3s = []
  let activeOutlineLink = null
  let currentStickyTop = stickyTop

  const makeHeading = ({ tagName, id, label, top, hasAnchor = true, visible = true }) => {
    const order = ++orderCounter
    const el = {
      tagName,
      id,
      _order: order,
      _top: top,
      _visible: visible,
      _hasAnchor: hasAnchor,
      textContent: `${label} #`,
      get offsetParent() {
        return this._visible ? docEl : null
      },
      getBoundingClientRect() {
        return { top: this._top - fakeWindow.scrollY, bottom: this._top - fakeWindow.scrollY + 32, height: 32 }
      },
      closest(sel) {
        if (sel === 'h2' && this.tagName === 'H2') return this
        if (sel === 'h2, h3' && (this.tagName === 'H2' || this.tagName === 'H3')) return this
        return null
      },
      querySelector(sel) {
        if (sel === '.header-anchor') return this._hasAnchor ? { className: 'header-anchor' } : null
        if (sel === '[id]') return null
        return null
      },
      cloneNode() {
        counters.cloneNode++
        return {
          textContent: label,
          querySelectorAll() { return [] },
        }
      },
      compareDocumentPosition(other) {
        return other._order > this._order ? 4 : 2
      },
    }
    byId.set(id, el)
    if (tagName === 'H3') docH3s.push(el)
    return el
  }

  const docEl = {
    _top: 100,
    _height: scrollHeight - 100,
    getBoundingClientRect() {
      return { top: this._top - fakeWindow.scrollY, height: this._height }
    },
    querySelectorAll(sel) {
      if (sel === 'h3[id]') {
        counters.qsaH3++
        return docH3s.slice()
      }
      return []
    },
  }

  const outlineEl = {
    querySelector(sel) {
      if (sel === '.outline-link.active') return activeOutlineLink
      return null
    },
  }

  const listeners = new Map()
  let rafQueue = []
  let rafId = 0

  const fakeWindow = {
    innerWidth: width,
    innerHeight: height,
    scrollY: 0,
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set())
      listeners.get(type).add(fn)
    },
    removeEventListener(type, fn) {
      listeners.get(type)?.delete(fn)
    },
    dispatch(type) {
      for (const fn of listeners.get(type) || []) fn()
    },
    getComputedStyle() {
      counters.getComputedStyle++
      return { top: currentStickyTop }
    },
    matchMedia: () => ({ matches: false }),
    scrollTo() {},
  }

  const fakeDocument = {
    documentElement: { scrollHeight },
    getElementById(id) {
      counters.getElementById++
      return byId.get(id) || null
    },
    querySelector(sel) {
      if (sel === '.vp-doc') return docEl
      if (sel === '.VPDocAsideOutline') return outlineEl
      if (sel === '.VPDocAsideOutline .outline-link.active') return activeOutlineLink
      return null
    },
  }

  const flushRaf = () => {
    const callbacks = rafQueue.splice(0)
    for (const cb of callbacks) cb()
  }

  const setOutlineActive = (href, text = '') => {
    activeOutlineLink = href
      ? { getAttribute: attr => (attr === 'href' ? href : null), textContent: text }
      : null
  }

  const setStickyTop = value => { currentStickyTop = value }

  const installGlobals = () => {
    const prev = {
      window: globalThis.window,
      document: globalThis.document,
      Node: globalThis.Node,
      requestAnimationFrame: globalThis.requestAnimationFrame,
      cancelAnimationFrame: globalThis.cancelAnimationFrame,
      MutationObserver: globalThis.MutationObserver,
    }
    globalThis.window = fakeWindow
    globalThis.document = fakeDocument
    globalThis.Node = { DOCUMENT_POSITION_FOLLOWING: 4 }
    globalThis.requestAnimationFrame = cb => {
      rafQueue.push(cb)
      return ++rafId
    }
    globalThis.cancelAnimationFrame = () => { rafQueue = [] }
    globalThis.MutationObserver = class {
      observe() {}
      disconnect() {}
    }
    return () => {
      globalThis.window = prev.window
      globalThis.document = prev.document
      globalThis.Node = prev.Node
      globalThis.requestAnimationFrame = prev.requestAnimationFrame
      globalThis.cancelAnimationFrame = prev.cancelAnimationFrame
      globalThis.MutationObserver = prev.MutationObserver
    }
  }

  const clearHeadings = () => {
    byId.clear()
    docH3s.length = 0
    activeOutlineLink = null
  }

  return {
    counters,
    resetCounters,
    makeHeading,
    clearHeadings,
    docEl,
    fakeWindow,
    flushRaf,
    setOutlineActive,
    setStickyTop,
    installGlobals,
  }
}

function createRenderer(docEl, getRailTop) {
  let subPatchCount = 0
  const node = (type, text = '') => ({
    type,
    text,
    props: {},
    children: [],
    parent: null,
    closest(sel) {
      return sel === '.vp-doc' ? docEl : null
    },
    getBoundingClientRect() {
      return { top: getRailTop(), height: 0 }
    },
  })
  function insert(child, parent, anchor = null) {
    remove(child)
    child.parent = parent
    const index = anchor ? parent.children.indexOf(anchor) : -1
    if (index < 0) parent.children.push(child)
    else parent.children.splice(index, 0, child)
  }
  function remove(child) {
    if (!child.parent) return
    const siblings = child.parent.children
    const index = siblings.indexOf(child)
    if (index >= 0) siblings.splice(index, 1)
    child.parent = null
  }
  const host = Vue.createRenderer({
    createElement: type => node(type),
    createText: text => node('#text', text),
    createComment: text => node('#comment', text),
    setText: (target, text) => { target.text = text },
    setElementText: (target, text) => {
      if (target.props?.class === 'section-rail-sub') subPatchCount++
      target.text = text
      target.children = []
    },
    patchProp: (target, key, previous, value) => {
      if (key === 'href' && target.props?.class === 'section-rail-sub' && previous !== value) subPatchCount++
      if (value == null) delete target.props[key]
      else target.props[key] = value
    },
    insert,
    remove,
    parentNode: target => target.parent,
    nextSibling: target => target.parent?.children[target.parent.children.indexOf(target) + 1] || null,
    insertStaticContent: (html, parent, anchor) => {
      const target = node('#static', html)
      insert(target, parent, anchor)
      return [target, target]
    },
  })
  const descendants = root => root.children.flatMap(child => [child, ...descendants(child)])
  const textOf = target => target.type === '#comment' ? '' : target.text + target.children.map(textOf).join('')
  return {
    host,
    root: node('root'),
    getSubPatchCount: () => subPatchCount,
    resetSubPatchCount: () => { subPatchCount = 0 },
    findByClass: (root, cls) => descendants(root).find(n => typeof n.props?.class === 'string' && n.props.class.split(/\s+/).includes(cls)),
    textOf,
  }
}

test('SectionRail caches headings and stickyTop with zero DOM lookups or activeSub churn across scroll frames', async t => {
  const dom = createFakeDom({ stickyTop: '56px' })
  const restore = dom.installGlobals()

  dom.makeHeading({ tagName: 'H2', id: 'sec-1', label: 'Section One', top: 200 })
  dom.makeHeading({ tagName: 'H3', id: 'sub-1a', label: 'Alpha Sub', top: 400 })
  dom.makeHeading({ tagName: 'H3', id: 'sub-1b', label: 'Beta Sub', top: 900 })
  dom.makeHeading({ tagName: 'H2', id: 'sec-2', label: 'Section Two', top: 1600 })

  const SectionRail = compileSectionRail()
  const items = Vue.ref([
    { id: 'sec-1', label: 'Section One' },
    { id: 'sec-2', label: 'Section Two' },
  ])
  let railTop = 56
  const ui = createRenderer(dom.docEl, () => railTop)
  const app = ui.host.createApp({
    setup: () => () => Vue.h(SectionRail, { items: items.value }),
  })
  app.mount(ui.root)
  t.after(() => {
    app.unmount()
    restore()
  })
  await Vue.nextTick()

  // Initial mount populates cache once
  assert.equal(dom.counters.qsaH3, 1)
  assert.equal(dom.counters.cloneNode, 2)
  assert.equal(dom.counters.getComputedStyle, 1)

  // Activate sub-1a via outline sync and scroll repeatedly on the same subheading
  dom.resetCounters()
  dom.setOutlineActive('#sub-1a', 'Alpha Sub')
  dom.fakeWindow.scrollY = 450
  dom.fakeWindow.dispatch('scroll')
  dom.flushRaf()
  await Vue.nextTick()

  const subNode = ui.findByClass(ui.root, 'section-rail-sub')
  assert.ok(subNode)
  assert.equal(ui.textOf(subNode), 'Alpha Sub')
  assert.equal(subNode.props.href, '#sub-1a')

  // Repeated scroll frames on the same active subheading should do 0 DOM queries, 0 clones, 0 style reads, 0 sub patches
  ui.resetSubPatchCount()
  for (let i = 0; i < 10; i++) {
    dom.fakeWindow.scrollY = 460 + i * 10
    dom.fakeWindow.dispatch('scroll')
    dom.flushRaf()
    await Vue.nextTick()
  }
  assert.equal(dom.counters.cloneNode, 0, 'scroll frames must not call cloneNode')
  assert.equal(dom.counters.getElementById, 0, 'scroll frames must not call getElementById')
  assert.equal(dom.counters.qsaH3, 0, 'scroll frames must not call querySelectorAll("h3[id]")')
  assert.equal(dom.counters.getComputedStyle, 0, 'scroll frames must not call getComputedStyle')
  assert.equal(ui.getSubPatchCount(), 0, 'unchanged activeSub must not re-patch subheading DOM')

  // Fallback path (no active outline link) also performs 0 DOM lookups/clones/scans during scroll
  dom.setOutlineActive(null)
  dom.fakeWindow.scrollY = 950
  dom.fakeWindow.dispatch('scroll')
  dom.flushRaf()
  await Vue.nextTick()
  assert.equal(ui.textOf(ui.findByClass(ui.root, 'section-rail-sub')), 'Beta Sub')

  ui.resetSubPatchCount()
  for (let i = 0; i < 5; i++) {
    dom.fakeWindow.scrollY = 960 + i * 10
    dom.fakeWindow.dispatch('scroll')
    dom.flushRaf()
    await Vue.nextTick()
  }
  assert.equal(dom.counters.cloneNode, 0)
  assert.equal(dom.counters.getElementById, 0)
  assert.equal(dom.counters.qsaH3, 0)
  assert.equal(dom.counters.getComputedStyle, 0)
  assert.equal(ui.getSubPatchCount(), 0)
})

test('SectionRail lazily caches unindexed outline targets, skips hidden details headings, and refreshes on resize and items change', async t => {
  const dom = createFakeDom({ stickyTop: '56px' })
  const restore = dom.installGlobals()

  dom.makeHeading({ tagName: 'H2', id: 'sec-1', label: 'Section One', top: 200 })
  const hiddenH3 = dom.makeHeading({ tagName: 'H3', id: 'sub-hidden', label: 'Hidden Detail', top: 400, visible: false })
  dom.makeHeading({ tagName: 'H3', id: 'sub-no-anchor', label: 'Custom Heading', top: 600, hasAnchor: false })

  const SectionRail = compileSectionRail()
  const items = Vue.ref([{ id: 'sec-1', label: 'Section One' }])
  let railTop = 70
  const ui = createRenderer(dom.docEl, () => railTop)
  const app = ui.host.createApp({
    setup: () => () => Vue.h(SectionRail, { items: items.value }),
  })
  app.mount(ui.root)
  t.after(() => {
    app.unmount()
    restore()
  })
  await Vue.nextTick()

  // Hidden heading inside collapsed <details> is skipped while offsetParent === null
  dom.resetCounters()
  dom.fakeWindow.scrollY = 450
  dom.fakeWindow.dispatch('scroll')
  dom.flushRaf()
  await Vue.nextTick()
  assert.equal(ui.findByClass(ui.root, 'section-rail-sub'), undefined)

  // Once <details> opens (offsetParent !== null), cached heading becomes active without re-scanning
  hiddenH3._visible = true
  dom.fakeWindow.dispatch('scroll')
  dom.flushRaf()
  await Vue.nextTick()
  assert.equal(ui.textOf(ui.findByClass(ui.root, 'section-rail-sub')), 'Hidden Detail')
  assert.equal(dom.counters.qsaH3, 0)
  assert.equal(dom.counters.cloneNode, 0)

  // Lazy one-time lookup for an outline heading outside the initial scan (no .header-anchor)
  dom.setOutlineActive('#sub-no-anchor', 'Custom Heading')
  dom.fakeWindow.dispatch('scroll')
  dom.flushRaf()
  await Vue.nextTick()
  assert.equal(ui.textOf(ui.findByClass(ui.root, 'section-rail-sub')), 'Custom Heading')
  assert.equal(dom.counters.getElementById, 1)
  assert.equal(dom.counters.cloneNode, 1)

  // Second frame for the same lazy heading hits cache
  dom.fakeWindow.dispatch('scroll')
  dom.flushRaf()
  await Vue.nextTick()
  assert.equal(dom.counters.getElementById, 1)
  assert.equal(dom.counters.cloneNode, 1)

  // Window resize refreshes stickyTop
  dom.setStickyTop('72px')
  dom.fakeWindow.dispatch('resize')
  dom.flushRaf()
  await Vue.nextTick()
  assert.equal(dom.counters.getComputedStyle, 1)
  const nav = ui.findByClass(ui.root, 'section-rail')
  assert.ok(nav.props.class.includes('is-stuck'), 'stickyTop 72px should mark railTop 70px as stuck')

  // Changing props.items rebuilds cache cleanly with no stale references
  dom.clearHeadings()
  dom.makeHeading({ tagName: 'H2', id: 'new-sec', label: 'New Section', top: 200 })
  dom.makeHeading({ tagName: 'H3', id: 'new-sub', label: 'New Sub', top: 350 })
  dom.resetCounters()
  items.value = [{ id: 'new-sec', label: 'New Section' }]
  await Vue.nextTick()
  await Vue.nextTick()
  await Vue.nextTick()
  assert.equal(ui.textOf(ui.findByClass(ui.root, 'section-rail-chapter')), 'New Section')
  assert.equal(ui.textOf(ui.findByClass(ui.root, 'section-rail-sub')), 'New Sub')
  assert.equal(dom.counters.qsaH3, 1)
})

test('SectionRail renders safely during SSR without browser globals', async () => {
  const SectionRail = compileSectionRail()
  const html = await renderToString(Vue.createSSRApp({
    setup: () => () => Vue.h(SectionRail, {
      items: [{ id: 'intro', label: 'Overview' }],
    }),
  }))
  assert.match(html, /<div class="section-rail"/)
  assert.doesNotMatch(html, /<nav[^>]*class="section-rail"/)
  assert.doesNotMatch(html, /class="section-rail"[^>]*aria-label=/)
  assert.match(html, /Overview/)
})
