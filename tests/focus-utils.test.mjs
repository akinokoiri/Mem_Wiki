import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as Vue from 'vue'
import { parse, compileScript } from '@vue/compiler-sfc'
import { focusProgrammatically } from '../.vitepress/theme/focus-utils.js'
import * as focusUtils from '../.vitepress/theme/focus-utils.js'
import * as icons from '../.vitepress/theme/components/icons.js'
import * as skills from '../.vitepress/data/skill-presentation.js'
import { SKILL_NODES } from '../.vitepress/data/skilltree.js'
import * as soulContinuation from '../.vitepress/data/soul-continuation.js'
import * as ghostFireDemo from '../.vitepress/data/ghost-fire-demo.js'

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

function compileSfc(file, deps = {}) {
  const { descriptor } = parse(read(file), { filename: file })
  const script = compileScript(descriptor, {
    id: file,
    inlineTemplate: true,
    templateOptions: { compilerOptions: { hoistStatic: false } },
  })
  return new Function('dependencies', injectImports(script.content).replace('export default', 'return'))({
    vue: Vue,
    vitepress: {
      withBase: value => value,
      getScrollOffset: () => 80,
      useRouter: () => ({ go() {} }),
      useData: () => ({
        theme: Vue.ref({ returnToTopLabel: '返回顶部' }),
        frontmatter: Vue.ref({}),
      }),
    },
    '../../data/locale.js': { useWikiLocale: () => ({ t: value => value, isEnglish: Vue.ref(false) }) },
    '../data/locale.js': { useWikiLocale: () => ({ t: value => value, isEnglish: Vue.ref(false) }) },
    '../focus-utils.js': focusUtils,
    '../theme/focus-utils.js': focusUtils,
    '../theme/components/icons.js': icons,
    '../data/skill-presentation.js': skills,
    '../../data/soul-continuation.js': soulContinuation,
    '../../data/ghost-fire-demo.js': ghostFireDemo,
    ...sharedSfcDeps,
    ...deps,
  })
}

const sharedSfcDeps = {}
sharedSfcDeps['./ToggleButtonGroup.vue'] = compileSfc('../.vitepress/theme/components/ToggleButtonGroup.vue')
sharedSfcDeps['./LiveStatus.vue'] = compileSfc('../.vitepress/theme/components/LiveStatus.vue')

function createMockElement(tagName, { tabIndex = -1, attrs = {}, disabled = false } = {}) {
  const attrMap = new Map(Object.entries(attrs))
  const listeners = new Map()
  const el = {
    tagName: tagName.toUpperCase(),
    tabIndex,
    disabled,
    focusCalls: [],
    hasAttribute(name) { return attrMap.has(name) },
    getAttribute(name) { return attrMap.has(name) ? attrMap.get(name) : null },
    setAttribute(name, value) { attrMap.set(name, String(value)) },
    removeAttribute(name) { attrMap.delete(name) },
    addEventListener(type, fn, opts) {
      if (!listeners.has(type)) listeners.set(type, [])
      listeners.get(type).push({ fn, once: Boolean(opts?.once) })
    },
    dispatchEvent(type) {
      const list = listeners.get(type) || []
      const remaining = []
      for (const item of list) {
        item.fn({ target: el })
        if (!item.once) remaining.push(item)
      }
      listeners.set(type, remaining)
    },
    focus(options) {
      el.focusCalls.push(options)
    },
  }
  return el
}

function createInMemoryRenderer() {
  let active = null
  const node = (type, text = '') => {
    const attrs = new Map()
    const listeners = new Map()
    const classes = new Set()
    const el = {
      type,
      tagName: type.toUpperCase(),
      text,
      value: '',
      options: [],
      props: {},
      style: {},
      children: [],
      parent: null,
      classList: {
        add: (...c) => c.forEach(x => classes.add(x)),
        remove: (...c) => c.forEach(x => classes.delete(x)),
        contains: c => classes.has(c),
      },
      get disabled() { return Boolean(el.props.disabled) },
      get tabIndex() {
        const tag = el.tagName
        if (['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'SUMMARY'].includes(tag)) return el.disabled ? -1 : 0
        if (tag === 'A' && el.props.href != null) return 0
        return attrs.has('tabindex') ? Number(attrs.get('tabindex')) : -1
      },
      hasAttribute(name) { return attrs.has(name) },
      getAttribute(name) { return attrs.has(name) ? attrs.get(name) : null },
      setAttribute(name, value) { attrs.set(name, String(value)) },
      removeAttribute(name) { attrs.delete(name) },
      addEventListener(type, fn, opts) {
        if (!listeners.has(type)) listeners.set(type, [])
        listeners.get(type).push({ fn, once: Boolean(opts?.once) })
      },
      removeEventListener() {},
      focus(options) {
        active = el
        el.lastFocusOptions = options
      },
      closest() { return null },
      getBoundingClientRect() { return { top: 0, bottom: 0, height: 0 } },
    }
    return el
  }
  function insert(child, parent, anchor = null) {
    remove(child)
    child.parent = parent
    const index = anchor ? parent.children.indexOf(anchor) : -1
    if (index < 0) parent.children.push(child)
    else parent.children.splice(index, 0, child)
  }
  function remove(child) {
    if (!child.parent) return
    if (active === child) active = null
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
    setElementText: (target, text) => { target.text = text; target.children = [] },
    patchProp: (target, key, _prev, value) => {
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
  const findAll = (root, pred) => descendants(root).filter(pred)
  const find = (root, pred) => descendants(root).find(pred)
  return { host, root: node('root'), getActive: () => active, setActive: el => { active = el }, find, findAll }
}

test('focusProgrammatically applies temporary tabindex="-1" on non-focusable elements and cleans it up on blur', () => {
  const heading = createMockElement('h2')
  assert.equal(focusProgrammatically(heading, { preventScroll: true }), true)
  assert.equal(heading.getAttribute('tabindex'), '-1')
  assert.deepEqual(heading.focusCalls, [{ preventScroll: true }])

  // Repeated focus before blur should not break cleanup
  assert.equal(focusProgrammatically(heading), true)
  assert.equal(heading.getAttribute('tabindex'), '-1')

  heading.dispatchEvent('blur')
  assert.equal(heading.hasAttribute('tabindex'), false)
})

test('focusProgrammatically preserves existing tabindex and natively focusable controls', () => {
  const btn = createMockElement('button', { tabIndex: 0 })
  assert.equal(focusProgrammatically(btn), true)
  assert.equal(btn.hasAttribute('tabindex'), false)
  assert.equal(btn.focusCalls.length, 1)

  const preTabbed = createMockElement('div', { attrs: { tabindex: '0' }, tabIndex: 0 })
  assert.equal(focusProgrammatically(preTabbed), true)
  assert.equal(preTabbed.getAttribute('tabindex'), '0')
  preTabbed.dispatchEvent('blur')
  assert.equal(preTabbed.getAttribute('tabindex'), '0')

  assert.equal(focusProgrammatically(null), false)
  assert.equal(focusProgrammatically(undefined), false)
  assert.equal(focusProgrammatically({}), false)
})

test('theme stylesheets define shared high-contrast focus tokens and remove focus-ring regressions', () => {
  const archiveCss = read('../.vitepress/theme/archive.css')
  assert.match(archiveCss, /--ink-focus-ring:\s*#1c6e75/)
  assert.match(archiveCss, /--ink-focus-ring:\s*#6fd0d4/)
  assert.match(archiveCss, /--ink-focus-width:\s*2px/)
  assert.match(archiveCss, /--ink-focus-offset:\s*4px/)
  assert.match(archiveCss, /\.ink-archive :focus-visible\s*\{[^}]*var\(--ink-focus-width\) solid var\(--ink-focus-ring\)/)

  const petWidgetsCss = read('../.vitepress/theme/pet-widgets.css')
  const iconFocusMatch = petWidgetsCss.match(/\.cmd-wheel-node\.has-icon:hover,\s*\.cmd-wheel-node\.has-icon:focus-visible\s*\{[^}]*\}/)
  assert.ok(iconFocusMatch, 'icon wheel focus rule should exist')
  assert.doesNotMatch(iconFocusMatch[0], /outline:\s*none/)

  const spCss = read('../.vitepress/theme/second-person.css')
  const spFocusMatch = spCss.match(/\.sp-yue-trigger:focus-visible,\s*\.sp-yue-heimu:focus-visible\s*\{[^}]*\}/)
  assert.ok(spFocusMatch, 'second-person focus rule should exist')
  assert.match(spFocusMatch[0], /outline:\s*var\(--ink-focus-width\) solid var\(--ink-focus-ring\)/)
  assert.doesNotMatch(spFocusMatch[0], /--sp-shimmer-edge/)

  const customCss = read('../.vitepress/theme/custom.css')
  const capsuleRule = customCss.match(/\.return-capsule\s*\{[^}]*\}/)
  assert.ok(capsuleRule, '.return-capsule rule should exist')
  assert.doesNotMatch(capsuleRule[0], /overflow:\s*hidden/)
  assert.match(customCss, /\.return-capsule \.return-capsule-main:focus-visible/)
  assert.match(customCss, /\.return-capsule \.return-capsule-close:focus-visible/)
})

test('SkillSummary moves focus to complementary enabled action or reset button when learn/refund disables', async () => {
  const SkillSummary = compileSfc('../.vitepress/components/SkillSummary.vue')
  const ui = createInMemoryRenderer()
  const learned = Vue.ref(false)
  const canLearn = Vue.ref(true)
  const canRefund = Vue.ref(false)
  const nodeProp = Object.values(SKILL_NODES).find(n => !n.isLock)
  assert.ok(nodeProp, 'should find a non-lock skill node')

  const app = ui.host.createApp({
    setup: () => () => Vue.h(SkillSummary, {
      node: nodeProp,
      points: 10,
      learned: learned.value,
      canLearn: canLearn.value,
      canRefund: canRefund.value,
      learnedIds: new Set(),
      onLearn: () => {
        learned.value = true
        canLearn.value = false
        canRefund.value = true
      },
      onRefund: () => {
        learned.value = false
        canLearn.value = true
        canRefund.value = false
      },
    }),
  })
  app.component('DST', Vue.defineComponent({ render: () => null }))
  app.mount(ui.root)
  await Vue.nextTick()

  const buttons = ui.findAll(ui.root, n => n.type === 'button' && n.parent?.props?.class === 'skill-control-buttons')
  const [learnBtn, refundBtn, resetBtn] = buttons
  assert.ok(learnBtn && refundBtn && resetBtn)

  // Learning disables learnBtn -> focus moves to refundBtn
  ui.setActive(learnBtn)
  await learnBtn.props.onClick()
  await Vue.nextTick()
  assert.equal(ui.getActive() === refundBtn, true, 'focus should move to refund button after learning')

  // Refunding disables refundBtn -> focus moves to learnBtn
  await refundBtn.props.onClick()
  await Vue.nextTick()
  assert.equal(ui.getActive() === learnBtn, true, 'focus should move to learn button after refunding')

  // If neither learn nor refund is enabled after learn, focus falls back to resetBtn
  app.unmount()
  const ui2 = createInMemoryRenderer()
  const app2 = ui2.host.createApp({
    setup: () => () => Vue.h(SkillSummary, {
      node: nodeProp,
      points: 1,
      learned: learned.value,
      canLearn: canLearn.value,
      canRefund: false,
      learnedIds: new Set(),
      onLearn: () => {
        learned.value = true
        canLearn.value = false
      },
    }),
  })
  app2.component('DST', Vue.defineComponent({ render: () => null }))
  app2.mount(ui2.root)
  await Vue.nextTick()
  const btns2 = ui2.findAll(ui2.root, n => n.type === 'button' && n.parent?.props?.class === 'skill-control-buttons')
  await btns2[0].props.onClick()
  await Vue.nextTick()
  assert.equal(ui2.getActive() === btns2[2], true, 'focus should fall back to reset button when refund is disabled')
  app2.unmount()
})

test('SoulContinuationSimulator moves focus to .reset-button when lethal attack kills character', async () => {
  const SoulContinuationSimulator = compileSfc('../.vitepress/theme/components/SoulContinuationSimulator.vue')
  const ui = createInMemoryRenderer()
  const app = ui.host.createApp({
    setup: () => () => Vue.h(SoulContinuationSimulator),
  })
  app.mount(ui.root)
  await Vue.nextTick()

  const resetBtn = ui.find(ui.root, n => n.props?.class === 'reset-button')
  const customInput = ui.find(ui.root, n => n.props?.id === 'continuation-custom-damage')
  const customHitBtn = ui.find(ui.root, n => typeof n.props?.class === 'string' && n.props.class.includes('custom-hit-button'))
  assert.ok(resetBtn && customInput && customHitBtn)

  // Set custom damage high enough to kill in one hit
  customInput.props.onChange({ type: 'change', target: { valueAsNumber: 9999, value: '9999' } })
  await Vue.nextTick()
  ui.setActive(customHitBtn)
  customHitBtn.props.onClick()
  await Vue.nextTick()
  await Vue.nextTick()
  assert.equal(customHitBtn.props.disabled, true)
  assert.equal(ui.getActive() === resetBtn, true, 'focus should move to reset button on death')
  app.unmount()
})

test('GhostFireDemo moves focus to .fire-play when stepping to the final finished stage', async () => {
  const prevWindow = globalThis.window
  const prevIO = globalThis.IntersectionObserver
  const prevRAF = globalThis.requestAnimationFrame
  const prevCAF = globalThis.cancelAnimationFrame
  globalThis.window = { matchMedia: () => ({ matches: true }) }
  globalThis.IntersectionObserver = class { observe() {} disconnect() {} }
  globalThis.requestAnimationFrame = () => 1
  globalThis.cancelAnimationFrame = () => {}

  try {
    const GhostFireDemo = compileSfc('../.vitepress/theme/components/GhostFireDemo.vue')
    const ui = createInMemoryRenderer()
    const app = ui.host.createApp({
      setup: () => () => Vue.h(GhostFireDemo),
    })
    app.mount(ui.root)
    await Vue.nextTick()

    const playBtn = ui.find(ui.root, n => n.props?.class === 'fire-play')
    const controls = ui.findAll(ui.root, n => n.type === 'button' && n.parent?.props?.class === 'fire-controls')
    const nextBtn = controls[1]
    assert.ok(playBtn && nextBtn)

    ui.setActive(nextBtn)
    for (let i = 0; i < ghostFireDemo.fireStages.length; i++) {
      if (!nextBtn.props.disabled) {
        nextBtn.props.onClick()
        await Vue.nextTick()
        await Vue.nextTick()
      }
    }
    assert.equal(nextBtn.props.disabled, true)
    assert.equal(ui.getActive() === playBtn, true, 'focus should move to play button when demo finishes')
    app.unmount()
  } finally {
    globalThis.window = prevWindow
    globalThis.IntersectionObserver = prevIO
    globalThis.requestAnimationFrame = prevRAF
    globalThis.cancelAnimationFrame = prevCAF
  }
})

test('StatusFilterBar moves focus to .sf-input when .sf-reset is clicked and unmounts', async () => {
  const prevWindow = globalThis.window
  const prevDocument = globalThis.document
  globalThis.window = {
    location: { hash: '' },
    addEventListener() {},
    removeEventListener() {},
  }
  globalThis.document = {
    querySelectorAll: () => [],
    getElementById: () => null,
  }

  try {
    const StatusFilterBar = compileSfc('../.vitepress/theme/components/StatusFilterBar.vue')
    const ui = createInMemoryRenderer()
    const app = ui.host.createApp({
      setup: () => () => Vue.h(StatusFilterBar),
    })
    app.mount(ui.root)
    await Vue.nextTick()

    const tabs = ui.findAll(ui.root, n => n.type === 'button' && String(n.props?.class || '').includes('sf-tab'))
    const input = ui.find(ui.root, n => n.props?.class === 'sf-input')
    assert.ok(tabs.length > 1 && input)

    // Activate a non-all category so .sf-reset mounts
    tabs[1].props.onClick()
    await Vue.nextTick()
    const resetBtn = ui.find(ui.root, n => n.props?.class === 'sf-reset')
    assert.ok(resetBtn)

    ui.setActive(resetBtn)
    resetBtn.props.onClick()
    await Vue.nextTick()
    await Vue.nextTick()
    assert.equal(ui.find(ui.root, n => n.props?.class === 'sf-reset'), undefined)
    assert.equal(ui.getActive() === input, true, 'focus should move to search input when reset unmounts')
    app.unmount()
  } finally {
    globalThis.window = prevWindow
    globalThis.document = prevDocument
  }
})

test('ReturnCapsule restores focus to main heading without scrolling when dismissed', async () => {
  const prevWindow = globalThis.window
  const prevDocument = globalThis.document
  const prevSessionStorage = globalThis.sessionStorage
  const prevRAF = globalThis.requestAnimationFrame
  const h1 = createMockElement('h1')
  const storage = new Map([
    ['mem_wiki_return_text', '上一节'],
    ['mem_wiki_return_url', '/mechanics/core'],
  ])
  globalThis.sessionStorage = {
    getItem: k => storage.get(k) ?? null,
    removeItem: k => storage.delete(k),
  }
  globalThis.requestAnimationFrame = cb => { cb(); return 1 }
  globalThis.window = {
    addEventListener() {},
    removeEventListener() {},
    getComputedStyle: () => ({ transitionDelay: '0s', transitionDuration: '0s', animationDelay: '0s', animationDuration: '0s' }),
  }
  globalThis.document = {
    body: { offsetHeight: 0 },
    querySelector: sel => (sel.includes('h1') ? h1 : null),
    getElementById: () => null,
  }

  try {
    const ReturnCapsule = compileSfc('../.vitepress/theme/components/ReturnCapsule.vue', {
      vue: { ...Vue, Transition: (_, { slots }) => slots.default?.() },
    })
    const ui = createInMemoryRenderer()
    const app = ui.host.createApp({
      setup: () => () => Vue.h(ReturnCapsule),
    })
    app.mount(ui.root)
    await Vue.nextTick()
    await Vue.nextTick()

    const closeBtn = ui.find(ui.root, n => n.props?.class === 'return-capsule-close')
    assert.ok(closeBtn)
    closeBtn.props.onClick({ stopPropagation() {} })
    await Vue.nextTick()

    assert.equal(h1.getAttribute('tabindex'), '-1')
    assert.deepEqual(h1.focusCalls, [{ preventScroll: true }])
    h1.dispatchEvent('blur')
    assert.equal(h1.hasAttribute('tabindex'), false)
    app.unmount()
  } finally {
    globalThis.window = prevWindow
    globalThis.document = prevDocument
    globalThis.sessionStorage = prevSessionStorage
    globalThis.requestAnimationFrame = prevRAF
  }
})

test('SectionRail jumpTo updates URL hash, preserves reduced-motion scroll, and focuses destination heading', async () => {
  const prevWindow = globalThis.window
  const prevDocument = globalThis.document
  const prevNode = globalThis.Node
  const prevRAF = globalThis.requestAnimationFrame
  const prevCAF = globalThis.cancelAnimationFrame
  const prevMO = globalThis.MutationObserver

  const heading = createMockElement('h2')
  heading.id = 'sec-target'
  heading.getBoundingClientRect = () => ({ top: 400, bottom: 432, height: 32 })
  heading.closest = sel => (sel.includes('h2') ? heading : null)
  heading.querySelector = () => null
  heading.cloneNode = () => ({ textContent: 'Target', querySelectorAll: () => [] })
  heading.compareDocumentPosition = () => 4

  const pushed = []
  let scrolled = null
  globalThis.window = {
    innerWidth: 1440,
    innerHeight: 900,
    scrollY: 100,
    location: { hash: '' },
    history: { pushState: (_s, _t, url) => pushed.push(url) },
    addEventListener() {},
    removeEventListener() {},
    getComputedStyle: () => ({ top: '56px' }),
    matchMedia: () => ({ matches: true }),
    scrollTo: opts => { scrolled = opts },
  }
  globalThis.document = {
    documentElement: { scrollHeight: 2000 },
    getElementById: id => (id === 'sec-target' ? heading : null),
    querySelector: () => null,
  }
  globalThis.Node = { DOCUMENT_POSITION_FOLLOWING: 4 }
  globalThis.requestAnimationFrame = () => 1
  globalThis.cancelAnimationFrame = () => {}
  globalThis.MutationObserver = class { observe() {} disconnect() {} }

  try {
    const MobileContentsStub = Vue.defineComponent({ props: { items: Array }, render: () => null })
    const SectionRail = compileSfc('../.vitepress/theme/components/SectionRail.vue', {
      './MobileContents.vue': MobileContentsStub,
    })
    const ui = createInMemoryRenderer()
    const app = ui.host.createApp({
      setup: () => () => Vue.h(SectionRail, { items: [{ id: 'sec-target', label: 'Target Section' }] }),
    })
    app.mount(ui.root)
    await Vue.nextTick()

    const link = ui.find(ui.root, n => n.type === 'a' && n.props?.class?.includes('section-rail-chapter'))
    assert.ok(link)
    link.props.onClick({ preventDefault() {} })

    assert.deepEqual(pushed, ['#sec-target'])
    assert.deepEqual(scrolled, { top: 388, behavior: 'auto' })
    assert.equal(heading.getAttribute('tabindex'), '-1')
    assert.deepEqual(heading.focusCalls, [{ preventScroll: true }])
    heading.dispatchEvent('blur')
    assert.equal(heading.hasAttribute('tabindex'), false)
    app.unmount()
  } finally {
    globalThis.window = prevWindow
    globalThis.document = prevDocument
    globalThis.Node = prevNode
    globalThis.requestAnimationFrame = prevRAF
    globalThis.cancelAnimationFrame = prevCAF
    globalThis.MutationObserver = prevMO
  }
})

test('CommandWheel jumpToDetail scrolls and focuses destination element with preventScroll', async () => {
  const prevWindow = globalThis.window
  const prevDocument = globalThis.document
  const target = createMockElement('section')
  let scrolled = null
  target.scrollIntoView = opts => { scrolled = opts }

  globalThis.window = {
    matchMedia: () => ({ matches: true, addEventListener() {}, removeEventListener() {} }),
  }
  globalThis.document = {
    getElementById: id => (id === 'detail-target' ? target : null),
  }

  try {
    const CommandWheel = compileSfc('../.vitepress/theme/components/CommandWheel.vue')
    const ui = createInMemoryRenderer()
    const app = ui.host.createApp({
      setup: () => () => Vue.h(CommandWheel, {
        title: '测试轮盘',
        slots: [{ id: 'a', name: '指令 A', summary: '说明', jumpTarget: 'detail-target' }],
      }),
    })
    app.mount(ui.root)
    await Vue.nextTick()

    const jumpBtn = ui.find(ui.root, n => n.props?.class === 'cmd-jump-btn')
    assert.ok(jumpBtn)
    jumpBtn.props.onClick()
    assert.deepEqual(scrolled, { behavior: 'auto', block: 'center' })
    assert.equal(target.getAttribute('tabindex'), '-1')
    assert.deepEqual(target.focusCalls, [{ preventScroll: true }])
    target.dispatchEvent('blur')
    assert.equal(target.hasAttribute('tabindex'), false)
    app.unmount()
  } finally {
    globalThis.window = prevWindow
    globalThis.document = prevDocument
  }
})
