import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as Vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { parse, compileScript } from '@vue/compiler-sfc'
import * as icons from '../.vitepress/theme/components/icons.js'
import * as previews from '../.vitepress/data/term-previews.js'
import * as termsZh from '../.vitepress/data/terms-zh.js'
import * as terms from '../.vitepress/data/terms-en.js'
import * as ui from '../.vitepress/data/ui-en.js'
import * as routing from '../.vitepress/data/locale-routing.js'
import * as skills from '../.vitepress/data/skill-presentation.js'
import * as skillLinks from '../.vitepress/data/skill-links.js'
import * as ghostFireDemo from '../.vitepress/data/ghost-fire-demo.js'
import * as dstBadge from '../.vitepress/data/dst-badge.js'
import * as focusUtils from '../.vitepress/theme/focus-utils.js'
import { SKILL_NODES } from '../.vitepress/data/skilltree.js'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')

// Compile the production SFCs, replacing only module imports with explicit Node
// dependencies. The VitePress boundary supplies the current locale and root base;
// translation, canonical identity, URLs and component logic all remain real.
function injectImports(source) {
  return source
    .replace(/import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"];?/g,
      (_, names, module) => `const {${names.replace(/\s+as\s+/g, ': ')}} = dependencies[${JSON.stringify(module)}];`)
    .replace(/import\s+(\w+)\s+from\s*['"]([^'"]+)['"];?/g,
      (_, name, module) => `const ${name} = dependencies[${JSON.stringify(module)}];`)
}
function fixture(language) {
  const lang = Vue.ref(language)
  const vitepress = { useData: () => ({ lang }), withBase: value => value }
  const localeSource = injectImports(read('../.vitepress/data/locale.js'))
    .replace('export function useWikiLocale', 'function useWikiLocale')
  const locale = new Function('dependencies', `${localeSource}\nreturn { useWikiLocale };`)({
    vue: Vue, vitepress, './ui-en.js': ui, './terms-en.js': terms, './terms-zh.js': termsZh, './locale-routing.js': routing,
  })
  function component(file, extra = {}) {
    const { descriptor } = parse(read(file), { filename: file })
    const script = compileScript(descriptor, {
      id: file, inlineTemplate: true,
      templateOptions: { compilerOptions: { hoistStatic: false } },
    })
    return new Function('dependencies', injectImports(script.content).replace('export default', 'return'))({
      vue: Vue, vitepress, './icons.js': icons,
      '../../data/locale.js': locale, '../data/locale.js': locale,
      '../../data/term-previews.js': previews, '../../data/terms-en.js': terms,
      '../../data/dst-badge.js': dstBadge,
      '../../data/ghost-fire-demo.js': ghostFireDemo,
      '../theme/components/icons.js': icons, '../data/skill-presentation.js': skills,
      '../data/skilltree.js': { SKILL_NODES }, '../data/skill-links.js': skillLinks,
      '../focus-utils.js': focusUtils, '../theme/focus-utils.js': focusUtils,
      ...extra,
    })
  }
  const ToggleButtonGroup = component('../.vitepress/theme/components/ToggleButtonGroup.vue')
  const LiveStatus = component('../.vitepress/theme/components/LiveStatus.vue')
  const sharedPrimitives = {
    './ToggleButtonGroup.vue': ToggleButtonGroup,
    './LiveStatus.vue': LiveStatus,
    '../theme/components/LiveStatus.vue': LiveStatus,
  }
  const SkillTreeNode = component('../.vitepress/components/SkillTreeNode.vue')
  const SkillTreeSimulator = component('../.vitepress/components/SkillTreeSimulator.vue', {
    './SkillTreeNode.vue': SkillTreeNode,
  })
  const LazyVideo = component('../.vitepress/theme/components/LazyVideo.vue', {
    '../visible-video.js': { observeVideo: () => () => {} },
  })
  const ShowcaseBlock = component('../.vitepress/theme/components/ShowcaseBlock.vue', {
    './LazyVideo.vue': LazyVideo,
  })
  return {
    lang,
    ToggleButtonGroup,
    LiveStatus,
    DST: component('../.vitepress/theme/components/DST.vue'),
    DSTIcon: component('../.vitepress/theme/components/DSTIcon.vue'),
    LazyVideo,
    ShowcaseBlock,
    SkillSummary: component('../.vitepress/components/SkillSummary.vue'),
    SkillTreeNode,
    SkillTreeSimulator,
    StatusFilterBar: component('../.vitepress/theme/components/StatusFilterBar.vue', sharedPrimitives),
    TierComparison: component('../.vitepress/theme/components/TierComparison.vue', sharedPrimitives),
    BeaconGrowthCalc: component('../.vitepress/theme/components/BeaconGrowthCalc.vue', sharedPrimitives),
    SageGrowthCalc: component('../.vitepress/theme/components/SageGrowthCalc.vue', sharedPrimitives),
    ChainsawBuilder: component('../.vitepress/theme/components/ChainsawBuilder.vue', sharedPrimitives),
    RepairCalculator: component('../.vitepress/theme/components/RepairCalculator.vue', sharedPrimitives),
    MoonP2MeleeDiagram: component('../.vitepress/theme/components/MoonP2MeleeDiagram.vue'),
    GhostFireDemo: component('../.vitepress/theme/components/GhostFireDemo.vue', sharedPrimitives),
    createSkillDetailPanel(zhMap = {}, enMap = {}) {
      const { descriptor } = parse(read('../.vitepress/components/SkillDetailPanel.vue'), { filename: 'SkillDetailPanel.vue' })
      const script = compileScript(descriptor, {
        id: 'SkillDetailPanel.vue', inlineTemplate: true,
        templateOptions: { compilerOptions: { hoistStatic: false } },
      })
      const source = injectImports(script.content)
        .replace(/import\.meta\.glob\(['"]\.\.\/\.\.\/mechanics\/skills_desc\/\*\.md['"]\)/, 'dependencies.__zhDesc')
        .replace(/import\.meta\.glob\(['"]\.\.\/\.\.\/en\/mechanics\/skills_desc\/\*\.md['"]\)/, 'dependencies.__enDesc')
        .replace('export default', 'return')
      return new Function('dependencies', source)({
        vue: Vue,
        '../data/locale.js': locale,
        '../theme/components/LiveStatus.vue': LiveStatus,
        __zhDesc: zhMap,
        __enDesc: enMap,
      })
    },
  }
}

// A minimal in-memory Vue host exercises real updates and slot reuse without a
// browser, network access, browser automation or a separate DOM dependency.
function renderer() {
  let active = null
  const node = (type, text = '') => {
    const el = {
      type, text, props: {}, style: {}, children: [], parent: null,
      addEventListener() {}, removeEventListener() {},
      getRootNode() { return el },
      get options() { return el.children.filter(c => c.type === 'option') },
      focus(options) { active = el; el.lastFocusOptions = options },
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
    patchProp: (target, key, previous, value) => {
      if (value == null) delete target.props[key]
      else target.props[key] = value
    },
    insert, remove,
    parentNode: target => target.parent,
    nextSibling: target => target.parent?.children[target.parent.children.indexOf(target) + 1] || null,
    insertStaticContent: (html, parent, anchor) => {
      const target = node('#static', html)
      insert(target, parent, anchor)
      return [target, target]
    },
  })
  return {
    host,
    root: node('root'),
    get activeElement() { return active },
    set activeElement(el) { active = el },
  }
}
const descendants = root => root.children.flatMap(child => [child, ...descendants(child)])
const text = target => target.type === '#comment' ? '' : target.text + target.children.map(text).join('')
const nounLinks = root => descendants(root).filter(target => target.props['data-term-preview'])

for (const language of ['en-US', 'zh-CN']) {
  test(`${language}: reused skill-summary nouns update their label, destination, icon and preview`, async t => {
    const { DST, SkillSummary } = fixture(language)
    const selected = Vue.ref(SKILL_NODES.mem_skill_soul_fire_1)
    const { host, root } = renderer()
    const app = host.createApp({
      setup: () => () => Vue.h(SkillSummary, {
        node: selected.value, points: 15, learned: false, canLearn: true,
        canRefund: false, learnedIds: new Set(),
      }),
    })
    app.component('DST', DST)
    app.mount(root)
    t.after(() => app.unmount())
    const prefix = language === 'en-US' ? '/en' : ''
    const cases = [
      ['mem_skill_soul_fire_1', '鬼火', 'Ghost Fire', 'ghost_fire'],
      ['mem_skill_soul_hand', '灵魂值', 'Soul', 'soul'],
      ['mem_skill_soul_fire_1', '鬼火', 'Ghost Fire', 'ghost_fire'],
    ]
    for (const [id, canonical, english, icon] of cases) {
      selected.value = SKILL_NODES[id]
      await Vue.nextTick()
      const noun = nounLinks(root)[0]
      assert.ok(noun, id)
      assert.equal(text(noun), language === 'en-US' ? english : canonical, `${id}: label`)
      assert.equal(noun.props.href, prefix + icons.linkMap[canonical], `${id}: destination`)
      assert.equal(noun.props['data-term-preview'], canonical, `${id}: preview identity`)
      assert.equal(descendants(noun).find(child => child.type === 'img')?.props.src, icons.iconMap[icon], `${id}: icon`)
    }
  })
}

test('approved English noun labels retain separate item and buff destinations in SSR', async () => {
  const { DST } = fixture('en-US')
  const app = Vue.createSSRApp({
    setup: () => () => Vue.h('div', [
      Vue.h(DST, { term: '电锯惊魂', icon: 'dj' }, { default: () => 'Dreadsaw' }),
      Vue.h(DST, { term: '电锯轰鸣', icon: 'djhm' }, { default: () => 'Revved Up' }),
    ]),
  })
  const html = await renderToString(app)
  assert.match(html, /Dreadsaw/)
  assert.match(html, /Revved Up/)
  assert.match(html, /href="\/en\/mechanics\/equipment.html#def-电锯惊魂"/)
  assert.match(html, /href="\/en\/mechanics\/statuses.html#def-电锯轰鸣"/)
  assert.match(html, /data-term-preview="电锯惊魂"/)
  assert.match(html, /data-term-preview="电锯轰鸣"/)
})

test('English numeric resource labels preserve authored values and canonical preview identity', async t => {
  const { DST } = fixture('en-US')
  const { host, root } = renderer()
  const app = host.createApp({
    setup: () => () => Vue.h('div', [
      Vue.h(DST, { icon: 'soul' }, { default: () => '−0.2/s' }),
      Vue.h(DST, { icon: 'health' }, { default: () => '+5' }),
    ]),
  })
  app.mount(root)
  t.after(() => app.unmount())
  const soul = nounLinks(root)[0]
  assert.equal(text(soul), '−0.2/s')
  assert.equal(soul.props['data-term-preview'], '灵魂值')
  assert.equal(soul.props.href, '/en' + icons.linkMap['灵魂值'])
  const health = descendants(root).find(target => target.type === 'span' && text(target) === '+5')
  assert.ok(health)
  assert.equal(health.props.href, undefined)
  assert.equal(health.props['data-term-preview'], undefined)
})

test('DST.vue renders non-link preview terms as native buttons with aria-expanded="false"', async () => {
  const { DST } = fixture('en-US')
  const html = await renderToString(Vue.createSSRApp({
    setup: () => () => Vue.h('div', [
      Vue.h(DST, { term: '芒伊木' }, { default: () => '芒伊木' }),
      Vue.h(DST, { term: '生命值', icon: 'health' }, { default: () => '生命值' }),
    ]),
  }))
  assert.match(html, /<button type="button" class="dst-noun"[^>]*data-term-preview="芒伊木" aria-expanded="false">/)
  assert.doesNotMatch(html, /<span[^>]*data-term-preview=/)
  assert.match(html, /<span class="dst-noun"[^>]*title="Base-game stat \/ term">/)
})

test('click-only language activation refreshes the actual URL before the router capture listener', () => {
  const listeners = []
  const window = {
    addEventListener: (type, listener, capture) => { listeners.push({ type, listener, capture }) },
    removeEventListener: () => {},
  }
  const location = { href: 'https://wiki.example/mechanics/skilltree.html#mem_skill_soul_fire_1' }
  class Element {
    constructor(anchor) { this.anchor = anchor }
    closest(selector) { return selector === 'a.wiki-language-switch' ? this.anchor : null }
  }
  const source = injectImports(read('../.vitepress/theme/language-switch-events.js'))
    .replaceAll('import.meta.hot', 'undefined')
  new Function('dependencies', 'window', 'Element', 'location', source)({
    '../data/locale-routing.js': routing,
  }, window, Element, location)
  assert.equal(listeners.length, 1)
  assert.equal(listeners[0].capture, true)
  const anchor = { href: '/en/mechanics/skilltree.html#mem_skill_soul_fire_1' }
  let routerDestination
  // VitePress installs its window capture handler after importing the theme.
  window.addEventListener('click', () => { routerDestination = anchor.href }, true)
  location.href = 'https://wiki.example/mechanics/skilltree.html?view=details#mem_spirit_link--意识转移'
  const event = { target: new Element(anchor) }
  for (const { listener } of listeners) listener(event)
  assert.equal(routerDestination, routing.counterpartUrl(location.href))
  assert.match(routerDestination, /#mem_spirit_link--/)
  assert.match(routerDestination, /\?view=details/)
})

test('click-only language activation ignores non-relative or protocol-relative targets', () => {
  const listeners = []
  const window = {
    addEventListener: (type, listener, capture) => { listeners.push({ type, listener, capture }) },
    removeEventListener: () => {},
  }
  const location = { href: 'https://wiki.example/en//example.invalid/test' }
  class Element {
    constructor(anchor) { this.anchor = anchor }
    closest(selector) { return selector === 'a.wiki-language-switch' ? this.anchor : null }
  }
  const source = injectImports(read('../.vitepress/theme/language-switch-events.js'))
    .replaceAll('import.meta.hot', 'undefined')
  for (const unsafeTarget of ['//example.invalid/test', 'https://example.invalid/test', '/\\example.invalid/test']) {
    listeners.length = 0
    new Function('dependencies', 'window', 'Element', 'location', source)({
      '../data/locale-routing.js': { counterpartUrl: () => unsafeTarget },
    }, window, Element, location)
    const anchor = { href: '/safe-fallback' }
    listeners[0].listener({ target: new Element(anchor) })
    assert.equal(anchor.href, '/safe-fallback')
  }
})

 test('approved Chinese display label retains canonical skill identity', async () => {
 const { DST } = fixture('zh-CN')
 const html = await renderToString(Vue.h(DST, { term: '意识转移', icon: 'ftxd' }, { default: () => '意识转移' }))
 assert.match(html, /身体力行/)
 assert.match(html, /data-term-preview="意识转移"/)
 assert.match(html, /#mem_spirit_link/)
 })

test('SkillSummary renders localized /mem quick-check commands for all 7 locks and sealed skills', async t => {
  for (const language of ['zh-CN', 'en-US']) {
    const { DST, SkillSummary } = fixture(language)
    const selected = Vue.ref(SKILL_NODES.mem_skill_soul_fire_1)
    const { host, root } = renderer()
    const app = host.createApp({
      setup: () => () => Vue.h(SkillSummary, {
        node: selected.value, points: 15, learned: false, canLearn: true,
        canRefund: false, learnedIds: new Set(),
      }),
    })
    app.component('DST', DST)
    app.mount(root)
    t.after(() => app.unmount())

    assert.doesNotMatch(text(root), /局内查询：|In-game check: /)

    for (const [lockId, zhCmd] of Object.entries(skills.AWAKENING_CMD)) {
      const expected = language === 'en-US'
        ? `In-game check: ${ui.uiTranslations[zhCmd]}`
        : `局内查询：${zhCmd}`
      for (const nodeId of [lockId, SKILL_NODES[lockId].connects[0]]) {
        selected.value = SKILL_NODES[nodeId]
        await Vue.nextTick()
        const cmdParagraph = descendants(root).find(child => child.props?.class === 'skill-awakening-cmd')
        assert.ok(cmdParagraph, `${language} ${nodeId}: missing .skill-awakening-cmd`)
        assert.equal(text(cmdParagraph), expected, `${language} ${nodeId}: awakeningCmd text`)
        const codes = descendants(cmdParagraph).filter(child => child.type === 'code').map(text)
        assert.equal(codes.length, 2, `${language} ${nodeId}: expected two <code> tokens`)
        if (language === 'en-US') {
          assert.doesNotMatch(text(root), /\p{Script=Han}/u, `en-US ${nodeId}: Han characters leaked`)
        }
      }
    }
  }
})

test('BeaconGrowthCalc, SageGrowthCalc, ChainsawBuilder, MoonP2MeleeDiagram, and GhostFireDemo render accurate math with zero Han leakage in English', async t => {
  const prevRaf = globalThis.requestAnimationFrame
  const prevCaf = globalThis.cancelAnimationFrame
  globalThis.requestAnimationFrame = () => 1
  globalThis.cancelAnimationFrame = () => {}
  t.after(() => {
    globalThis.requestAnimationFrame = prevRaf
    globalThis.cancelAnimationFrame = prevCaf
  })

  const { BeaconGrowthCalc, SageGrowthCalc, ChainsawBuilder, MoonP2MeleeDiagram, GhostFireDemo } = fixture('en-US')

  // BeaconGrowthCalc: 1-80 CDR (-40% cap), costRed 0, >80 +0.125%/pt dual-laser, 36/5/2 fixed pools, tiered soul costs
  const emitted = []
  const beaconHtml200 = await renderToString(Vue.createSSRApp({
    setup: () => () => Vue.h(BeaconGrowthCalc, {
      modelValue: 200,
      channeling: true,
      onStatsChange: payload => emitted.push(payload),
    }),
  }))
  assert.doesNotMatch(beaconHtml200, /\p{Script=Han}/u, 'BeaconGrowthCalc EN leaked Han')
  assert.match(beaconHtml200, /−40%/)
  assert.match(beaconHtml200, /\+15%/)
  assert.match(beaconHtml200, /12 \/ 13\.5 \/ 13\.5/)
  assert.match(beaconHtml200, /24 \/ 27 \/ 30/)
  assert.match(beaconHtml200, /48 \/ 54 \/ 60/)
  assert.match(beaconHtml200, /36 items · 240s/)
  assert.match(beaconHtml200, /5 items · 240s/)
  assert.match(beaconHtml200, /2 items · 480s/)
  assert.match(beaconHtml200, / - Notional/)
  assert.equal(emitted.at(-1)?.cdr, 0.4)
  assert.equal(emitted.at(-1)?.costRed, 0)
  assert.equal(emitted.at(-1)?.damageBonusPct, 15)

  // SageGrowthCalc: 12-pt planar threshold, 31 & 34 presets, 50/50 delayed detonation note
  const sageHtml = await renderToString(Vue.createSSRApp({
    setup: () => () => Vue.h(SageGrowthCalc),
  }))
  assert.doesNotMatch(sageHtml, /\p{Script=Han}/u, 'SageGrowthCalc EN leaked Han')
  assert.match(sageHtml, /31 \(Vanilla Full Reference\)/)
  assert.match(sageHtml, /31 \+ Corrupted Staff \(34 pts\)/)
  assert.match(sageHtml, /50% Phys \+ 50% Planar/)

  // ChainsawBuilder: base & maxed shadow level = 5
  const chainsawHtml = await renderToString(Vue.createSSRApp({
    setup: () => () => Vue.h(ChainsawBuilder),
  }))
  assert.doesNotMatch(chainsawHtml, /\p{Script=Han}/u, 'ChainsawBuilder EN leaked Han')
  assert.match(chainsawHtml, /Shadow Level \+2/)
  const { host: csHost, root: csRoot } = renderer()
  const csApp = csHost.createApp({ setup: () => () => Vue.h(ChainsawBuilder) })
  csApp.mount(csRoot)
  try {
    const all3Btn = descendants(csRoot).find(n => n.type === 'button' && text(n) === 'All 3 Upgrades')
    assert.ok(all3Btn, 'ChainsawBuilder should have All 3 Upgrades preset')
    all3Btn.props.onClick?.()
    await Vue.nextTick()
    assert.match(text(csRoot), /Roar-Driven Heartstopper - Ascended/)
    assert.match(text(csRoot), /Shadow Level5Sanity drain for other wearers: 15\/min/)
  } finally {
    csApp.unmount()
  }

  // MoonP2MeleeDiagram: all 3 tabs including anti-true-combo counter & 3-unit/6s swipe
  const { host, root } = renderer()
  const moonApp = host.createApp({ setup: () => () => Vue.h(MoonP2MeleeDiagram) })
  moonApp.mount(root)
  try {
    const tabButtons = descendants(root).filter(n => n.type === 'button' && n.props['aria-pressed'] !== undefined)
    assert.ok(tabButtons.length >= 3, 'MoonP2MeleeDiagram should expose 3 tabs')
    for (const btn of tabButtons.slice(0, 3)) {
      btn.props.onClick?.()
      await Vue.nextTick()
      assert.doesNotMatch(text(root), /\p{Script=Han}/u, `MoonP2MeleeDiagram EN tab "${text(btn)}" leaked Han`)
    }
    const armorButtons = descendants(root).filter(n => n.type === 'button' && /armor \(0\.(32|52|58)s\)/.test(text(n)))
    assert.equal(armorButtons.length, 3, 'MoonP2MeleeDiagram counter tab should expose 3 armor warning cases')
    for (const btn of armorButtons) {
      btn.props.onClick?.()
      await Vue.nextTick()
      assert.doesNotMatch(text(root), /\p{Script=Han}/u, `MoonP2MeleeDiagram counter case "${text(btn)}" leaked Han`)
    }
  } finally {
    moonApp.unmount()
  }

  // GhostFireDemo: bare-hands removal & 6 ambient birds note in EN
  const ghostHtml = await renderToString(Vue.createSSRApp({
    setup: () => () => Vue.h(GhostFireDemo),
  }))
  const ghostVisibleAndAria = [
    ghostHtml.replace(/<[^>]+>/g, ' '),
    ...[...ghostHtml.matchAll(/aria-label="([^"]*)"/g)].map(m => m[1]),
  ].join('\n')
  assert.doesNotMatch(ghostVisibleAndAria, /\p{Script=Han}/u, 'GhostFireDemo EN leaked Han')
  assert.match(ghostHtml, /does not require bare hands/)
  assert.match(ghostHtml, /ordinary ambient birds/)
})

for (const language of ['zh-CN', 'en-US']) {
  test(`${language}: SkillTreeNode exposes native button semantics, localized status aria-labels, aria-current, and decorative images`, async t => {
    const { SkillTreeNode } = fixture(language)
    const status = Vue.ref('normal_selectable')
    const isFocused = Vue.ref(false)
    const currentNode = Vue.ref(SKILL_NODES.mem_skill_soul_fire_1)
    const { host, root } = renderer()
    const app = host.createApp({
      setup: () => () => Vue.h(SkillTreeNode, {
        node: currentNode.value,
        status: status.value,
        isFocused: isFocused.value,
      }),
    })
    app.mount(root)
    t.after(() => app.unmount())

    const expectedStatuses = language === 'en-US'
      ? {
          normal_unlocked: 'Learned',
          normal_selectable: 'Available to learn',
          normal_unselected: 'Unavailable',
          lock_open: 'Path unlocked',
          lock_closed: 'Prerequisites unmet',
        }
      : {
          normal_unlocked: '已学习',
          normal_selectable: '可以学习',
          normal_unselected: '不可学习',
          lock_open: '路径已通',
          lock_closed: '前置未满足',
        }

    const cases = [
      ['mem_skill_soul_fire_1', 'normal_selectable', false],
      ['mem_skill_soul_fire_1', 'normal_unlocked', true],
      ['mem_skill_soul_fire_2', 'normal_unselected', false],
      ['mem_skill_soul_lock_1', 'lock_closed', false],
      ['mem_skill_soul_lock_1', 'lock_open', true],
    ]

    for (const [nodeId, nodeStatus, focused] of cases) {
      currentNode.value = SKILL_NODES[nodeId]
      status.value = nodeStatus
      isFocused.value = focused
      await Vue.nextTick()

      const button = descendants(root).find(child => child.type === 'button')
      assert.ok(button, `${language} ${nodeId}: expected native <button>`)
      assert.equal(button.props.type, 'button')
      assert.equal(button.props['aria-pressed'], undefined, `${language} ${nodeId}: should not set aria-pressed`)
      assert.equal(button.props['aria-current'], focused ? 'true' : undefined, `${language} ${nodeId}: aria-current`)

      const zhTitle = skills.skillTitle(nodeId)
      const expectedTitle = language === 'en-US' ? ui.uiTranslations[zhTitle] : zhTitle
      const expectedLabel = language === 'en-US'
        ? `${expectedTitle}, ${expectedStatuses[nodeStatus]}`
        : `${expectedTitle}，${expectedStatuses[nodeStatus]}`
      assert.equal(button.props['aria-label'], expectedLabel, `${language} ${nodeId}: aria-label`)
      if (language === 'en-US') {
        assert.doesNotMatch(button.props['aria-label'], /\p{Script=Han}/u, `en-US ${nodeId}: Han leaked in aria-label`)
      }

      const imgs = descendants(button).filter(child => child.type === 'img')
      assert.ok(imgs.length >= 2, `${language} ${nodeId}: expected decorative image layers`)
      for (const img of imgs) {
        assert.equal(img.props.alt, '')
        assert.equal(img.props['aria-hidden'], 'true')
      }
    }
  })

  test(`${language}: SkillTreeSimulator supports Escape and clear-selection button with focus restoration`, async t => {
    const { SkillTreeSimulator } = fixture(language)
    const selectedEvents = []
    const env = renderer()
    const { host, root } = env
    const originalDocument = globalThis.document
    globalThis.document = { get activeElement() { return env.activeElement } }
    t.after(() => { globalThis.document = originalDocument })
    const app = host.createApp({
      setup: () => () => Vue.h(SkillTreeSimulator, {
        maxPoints: 15,
        onSelect: id => selectedEvents.push(id),
      }),
    })
    app.mount(root)
    t.after(() => app.unmount())

    const clearText = language === 'en-US' ? 'Clear selection' : '取消选择'
    const findClearBtn = () => descendants(root).find(child => child.type === 'button' && child.props.class === 'tree-clear-btn')
    const findNodeBtns = () => descendants(root).filter(child => child.type === 'button' && child.props.class === 'skill-node')
    const board = descendants(root).find(child => child.props?.class === 'skill-tree-board')
    assert.ok(board, `${language}: expected .skill-tree-board`)
    assert.equal(findClearBtn(), undefined, `${language}: clear button should be hidden before selection`)

    // Select a non-first node and verify aria-current + clear button visibility
    const nodeBtns = findNodeBtns()
    assert.ok(nodeBtns.length >= 2, `${language}: expected at least 2 skill-node buttons`)
    const nodeBtn = nodeBtns[1]
    nodeBtn.focus()
    nodeBtn.props.onClick?.({ stopPropagation() {} })
    await Vue.nextTick()
    assert.equal(nodeBtn.props['aria-current'], 'true')
    const clearBtn = findClearBtn()
    assert.ok(clearBtn, `${language}: clear button should appear when a node is selected`)
    assert.equal(text(clearBtn), clearText)

    // Clear selection via Escape key while focused on the skill node keeps focus on the node
    board.props.onKeydown?.({ key: 'Escape' })
    await Vue.nextTick()
    await Vue.nextTick()
    assert.equal(nodeBtn.props['aria-current'], undefined)
    assert.equal(findClearBtn(), undefined)
    assert.equal(selectedEvents.at(-1), null)
    assert.ok(env.activeElement === nodeBtn, `${language}: Escape on node should keep focus on that node`)

    // Select again, focus the clear-selection button, activate it, and verify focus returns to the previously selected node
    nodeBtn.props.onClick?.({ stopPropagation() {} })
    await Vue.nextTick()
    const clearBtnAgain = findClearBtn()
    assert.ok(clearBtnAgain)
    clearBtnAgain.focus()
    clearBtnAgain.props.onClick?.()
    await Vue.nextTick()
    await Vue.nextTick()
    assert.equal(nodeBtn.props['aria-current'], undefined)
    assert.equal(findClearBtn(), undefined)
    assert.equal(selectedEvents.at(-1), null)
    assert.ok(env.activeElement === nodeBtn, `${language}: activating clear button should restore focus to the previously selected node`)
    assert.deepEqual(nodeBtn.lastFocusOptions, { preventScroll: true })

    // Escape while focused on the clear-selection button should also restore focus to the previously selected node
    nodeBtn.props.onClick?.({ stopPropagation() {} })
    await Vue.nextTick()
    const clearBtnEscape = findClearBtn()
    assert.ok(clearBtnEscape)
    clearBtnEscape.focus()
    board.props.onKeydown?.({ key: 'Escape' })
    await Vue.nextTick()
    await Vue.nextTick()
    assert.equal(findClearBtn(), undefined)
    assert.ok(env.activeElement === nodeBtn, `${language}: Escape on clear button should restore focus to the previously selected node`)

    // Clearing selection when focus is elsewhere should not hijack focus back to the node
    nodeBtn.props.onClick?.({ stopPropagation() {} })
    await Vue.nextTick()
    env.activeElement = root
    findClearBtn().props.onClick?.()
    await Vue.nextTick()
    await Vue.nextTick()
    assert.ok(env.activeElement === root, `${language}: clearing when clear button is unfocused should not hijack focus`)

    if (language === 'en-US') {
      assert.doesNotMatch(text(root), /\p{Script=Han}/u, 'SkillTreeSimulator EN leaked Han')
    }
  })

  test(`${language}: DSTIcon is decorative by default and supports optional informative label`, async () => {
    const { DSTIcon } = fixture(language)
    const decorativeHtml = await renderToString(Vue.createSSRApp({
      setup: () => () => Vue.h(DSTIcon, { icon: 'qjdxy' }),
    }))
    assert.match(decorativeHtml, /\balt(?:="")?(?=[\s>])/)
    assert.doesNotMatch(decorativeHtml, /\balt="[^"]+"/)
    assert.match(decorativeHtml, /\baria-hidden="true"/)
    assert.doesNotMatch(decorativeHtml, /\btitle=/)

    const informativeHtml = await renderToString(Vue.createSSRApp({
      setup: () => () => Vue.h(DSTIcon, { icon: 'soul', label: '灵魂值' }),
    }))
    const expectedAlt = language === 'en-US' ? 'Soul' : '灵魂值'
    assert.match(informativeHtml, new RegExp(`alt="${expectedAlt}"`))
    assert.doesNotMatch(informativeHtml, /\baria-hidden=/)
    assert.doesNotMatch(informativeHtml, /\btitle=/)
  })

  test(`${language}: ShowcaseBlock binds aria-labelledby from slot heading and honors explicit videoLabel`, async () => {
    const { ShowcaseBlock } = fixture(language)
    const labelledByHtml = await renderToString(Vue.createSSRApp({
      setup: () => () => Vue.h(ShowcaseBlock, { video: '/videos/66hl_web.webm' }, {
        default: () => [
          Vue.h('h4', { id: '_66号令' }, language === 'en-US' ? 'Orbit Drop' : '轨道投送'),
          Vue.h('p', 'Demo text'),
        ],
      }),
    }))
    assert.match(labelledByHtml, /<video[^>]*aria-labelledby="_66号令"/)
    assert.doesNotMatch(labelledByHtml, /<video[^>]*aria-label=/)

    const staticHeadingHtml = await renderToString(Vue.createSSRApp({
      setup: () => () => Vue.h(ShowcaseBlock, { video: '/videos/qmzz_web.webm' }, {
        default: () => [
          Vue.createStaticVNode('<h4 id="全面战争" tabindex="-1">Total War</h4><p>Demo</p>', 2),
        ],
      }),
    }))
    assert.match(staticHeadingHtml, /<video[^>]*aria-labelledby="全面战争"/)

    const customLabel = language === 'en-US' ? 'Orbit Drop gameplay demo' : '轨道投送实机演示'
    const explicitLabelHtml = await renderToString(Vue.createSSRApp({
      setup: () => () => Vue.h(ShowcaseBlock, { video: '/videos/66hl_web.webm', videoLabel: customLabel }, {
        default: () => [
          Vue.h('h4', { id: '_66号令' }, language === 'en-US' ? 'Orbit Drop' : '轨道投送'),
        ],
      }),
    }))
    assert.match(explicitLabelHtml, new RegExp(`<video[^>]*aria-label="${customLabel}"`))
    assert.doesNotMatch(explicitLabelHtml, /<video[^>]*aria-labelledby=/)
  })

  test(`${language}: StatusFilterBar and TierComparison emit toggle button groups without tablist roles`, async t => {
    const prevWindow = globalThis.window
    const prevDocument = globalThis.Document
    const prevShadowRoot = globalThis.ShadowRoot
    globalThis.window = { location: { hash: '' }, addEventListener() {}, removeEventListener() {} }
    globalThis.Document = class Document {}
    globalThis.ShadowRoot = class ShadowRoot {}
    t.after(() => {
      globalThis.window = prevWindow
      globalThis.Document = prevDocument
      globalThis.ShadowRoot = prevShadowRoot
    })

    const { StatusFilterBar, TierComparison } = fixture(language)

    const { host: sfHost, root: sfRoot } = renderer()
    const sfApp = sfHost.createApp({ setup: () => () => Vue.h(StatusFilterBar) })
    sfApp.mount(sfRoot)
    const { host: tcHost, root: tcRoot } = renderer()
    const tcApp = tcHost.createApp({
      setup: () => () => Vue.h(TierComparison, {
        rows: [{ id: 'cmd1', name: '中天', tier1: 'A', tier2: 'B', tier3: 'C' }],
      }),
    })
    tcApp.mount(tcRoot)
    try {
      const sfGroup = descendants(sfRoot).find(n => n.props?.role === 'group')
      assert.ok(sfGroup, `${language}: StatusFilterBar should render role="group"`)
      assert.equal(descendants(sfRoot).some(n => n.props?.role === 'tablist' || n.props?.role === 'tab'), false)
      const sfButtons = descendants(sfGroup).filter(n => n.type === 'button')
      assert.equal(sfButtons.length, 6)
      assert.equal(sfButtons[0].props['aria-pressed'], 'true')
      assert.equal(sfButtons[1].props['aria-pressed'], 'false')
      sfButtons[1].props.onClick?.()
      await Vue.nextTick()
      assert.equal(sfButtons[0].props['aria-pressed'], 'false')
      assert.equal(sfButtons[1].props['aria-pressed'], 'true')

      const tcGroup = descendants(tcRoot).find(n => n.props?.role === 'group')
      assert.ok(tcGroup, `${language}: TierComparison should render role="group"`)
      assert.equal(descendants(tcRoot).some(n => n.props?.role === 'tablist' || n.props?.role === 'tab'), false)
      const tcButtons = descendants(tcGroup).filter(n => n.type === 'button')
      assert.equal(tcButtons.length, 4)
      assert.equal(tcButtons[0].props['aria-pressed'], 'true')
      assert.equal(tcButtons[2].props['aria-pressed'], 'false')
      tcButtons[2].props.onClick?.()
      await Vue.nextTick()
      assert.equal(tcButtons[0].props['aria-pressed'], 'false')
      assert.equal(tcButtons[2].props['aria-pressed'], 'true')
    } finally {
      sfApp.unmount()
      tcApp.unmount()
    }
  })

  test(`${language}: Calculator presets expose accurate aria-pressed and persistent live status regions`, async t => {
    const prevDocument = globalThis.Document
    const prevShadowRoot = globalThis.ShadowRoot
    globalThis.Document = class Document {}
    globalThis.ShadowRoot = class ShadowRoot {}
    t.after(() => {
      globalThis.Document = prevDocument
      globalThis.ShadowRoot = prevShadowRoot
    })

    const { BeaconGrowthCalc, SageGrowthCalc, ChainsawBuilder, RepairCalculator } = fixture(language)

    // BeaconGrowthCalc
    const { host: bHost, root: bRoot } = renderer()
    const bApp = bHost.createApp({ setup: () => () => Vue.h(BeaconGrowthCalc) })
    bApp.mount(bRoot)
    t.after(() => bApp.unmount())
    const bPresets = descendants(bRoot).filter(n => n.type === 'button' && String(n.props.class || '').includes('bc-preset'))
    assert.equal(bPresets.length, 5)
    assert.equal(bPresets.filter(b => b.props['aria-pressed'] === 'true').length, 1)
    const bStatus = descendants(bRoot).find(n => n.props?.role === 'status')
    assert.ok(bStatus, `${language}: BeaconGrowthCalc should mount role="status"`)
    assert.equal(bStatus.props['aria-live'], 'polite')
    bPresets[0].props.onClick?.()
    await Vue.nextTick()
    assert.equal(bPresets[0].props['aria-pressed'], 'true')
    assert.equal(bPresets[1].props['aria-pressed'], 'false')

    // SageGrowthCalc
    const { host: sHost, root: sRoot } = renderer()
    const sApp = sHost.createApp({ setup: () => () => Vue.h(SageGrowthCalc) })
    sApp.mount(sRoot)
    t.after(() => sApp.unmount())
    const sPresets = descendants(sRoot).filter(n => n.type === 'button' && String(n.props.class || '').includes('bc-preset'))
    assert.equal(sPresets.length, 5)
    assert.ok(sPresets.every(b => b.props['aria-pressed'] === 'false'))
    sPresets[4].props.onClick?.()
    await Vue.nextTick()
    assert.equal(sPresets[4].props['aria-pressed'], 'true')
    assert.equal(sPresets[3].props['aria-pressed'], 'false')
    const sStatuses = descendants(sRoot).filter(n => n.props?.role === 'status')
    assert.equal(sStatuses.length, 2, `${language}: SageGrowthCalc should mount two role="status" pills`)

    // ChainsawBuilder
    const { host: cHost, root: cRoot } = renderer()
    const cApp = cHost.createApp({ setup: () => () => Vue.h(ChainsawBuilder) })
    cApp.mount(cRoot)
    t.after(() => cApp.unmount())
    const cPresets = descendants(cRoot).filter(n => n.type === 'button' && String(n.props.class || '').includes('cb-preset'))
    assert.equal(cPresets.length, 3)
    assert.equal(cPresets[0].props['aria-pressed'], 'true')
    assert.equal(cPresets[2].props['aria-pressed'], 'false')
    cPresets[2].props.onClick?.()
    await Vue.nextTick()
    assert.equal(cPresets[0].props['aria-pressed'], 'false')
    assert.equal(cPresets[2].props['aria-pressed'], 'true')
    const cStatus = descendants(cRoot).find(n => n.props?.role === 'status')
    assert.ok(cStatus, `${language}: ChainsawBuilder should mount role="status"`)
    assert.equal(cStatus.props['aria-live'], 'polite')

    // RepairCalculator
    const repairHtml = await renderToString(Vue.createSSRApp({
      setup: () => () => Vue.h(RepairCalculator),
    }))
    assert.match(repairHtml, /role="status"[^>]*aria-live="polite"/)
    if (language === 'en-US') {
      assert.doesNotMatch(repairHtml, /\p{Script=Han}/u, 'RepairCalculator EN leaked Han')
    }
  })

  test(`${language}: SkillDetailPanel keeps status and alert live regions mounted across state transitions`, async t => {
    let resolveReady
    let rejectError
    const makeMap = prefix => ({
      [`${prefix}skill_ready.md`]: () => new Promise(resolve => { resolveReady = resolve }),
      [`${prefix}skill_error.md`]: () => new Promise((_, reject) => { rejectError = reject }),
    })
    const { createSkillDetailPanel } = fixture(language)
    const SkillDetailPanel = createSkillDetailPanel(
      makeMap('../../mechanics/skills_desc/'),
      makeMap('../../en/mechanics/skills_desc/'),
    )

    const skillId = Vue.ref('skill_ready')
    const { host, root } = renderer()
    const app = host.createApp({
      setup: () => () => Vue.h(SkillDetailPanel, { skillId: skillId.value }),
    })
    app.mount(root)
    t.after(() => app.unmount())

    const statusNode = descendants(root).find(n => n.props?.role === 'status')
    const alertNode = descendants(root).find(n => n.props?.role === 'alert')
    assert.ok(statusNode, `${language}: status live region should be mounted during loading`)
    assert.ok(alertNode, `${language}: alert live region should be mounted during loading`)
    assert.equal(statusNode.props['aria-live'], 'polite')
    assert.equal(alertNode.props['aria-live'], 'assertive')
    assert.ok(text(statusNode).length > 0)
    assert.equal(text(alertNode), '')

    // Transition to ready: same DOM nodes stay mounted
    resolveReady({ default: Vue.defineComponent({ render: () => Vue.h('div', 'Skill details') }) })
    await Promise.resolve()
    await Vue.nextTick()
    assert.equal(descendants(root).find(n => n.props?.role === 'status'), statusNode)
    assert.equal(descendants(root).find(n => n.props?.role === 'alert'), alertNode)
    assert.equal(text(statusNode), '')

    // Transition to missing
    skillId.value = 'skill_missing'
    await Vue.nextTick()
    assert.equal(descendants(root).find(n => n.props?.role === 'status'), statusNode)
    assert.ok(text(statusNode).length > 0)

    // Transition to error
    skillId.value = 'skill_error'
    await Vue.nextTick()
    rejectError(new Error('network'))
    await Promise.resolve()
    await Vue.nextTick()
    assert.equal(descendants(root).find(n => n.props?.role === 'alert'), alertNode)
    assert.ok(text(alertNode).length > 0)
  })

  test(`${language}: GhostFireDemo silences live announcements during playback and enables polite mode on manual step or completion`, async t => {
    const prevRaf = globalThis.requestAnimationFrame
    const prevCaf = globalThis.cancelAnimationFrame
    const prevWindow = globalThis.window
    const prevIO = globalThis.IntersectionObserver
    let observerCallback
    globalThis.requestAnimationFrame = () => 1
    globalThis.cancelAnimationFrame = () => {}
    globalThis.window = { matchMedia: () => ({ matches: false }) }
    globalThis.IntersectionObserver = class {
      constructor(cb) { observerCallback = cb }
      observe() {}
      disconnect() {}
    }
    t.after(() => {
      globalThis.requestAnimationFrame = prevRaf
      globalThis.cancelAnimationFrame = prevCaf
      globalThis.window = prevWindow
      globalThis.IntersectionObserver = prevIO
    })

    const { GhostFireDemo } = fixture(language)
    const { host, root } = renderer()
    const app = host.createApp({ setup: () => () => Vue.h(GhostFireDemo) })
    app.mount(root)
    try {
      const caption = descendants(root).find(n => n.props?.role === 'status')
      assert.ok(caption, `${language}: GhostFireDemo should mount role="status" caption`)
      assert.equal(caption.props['aria-live'], 'off', `${language}: initial idle caption should be aria-live="off"`)

      // Intersection auto-play starts playback while keeping aria-live="off"
      observerCallback?.([{ isIntersecting: true }])
      await Vue.nextTick()
      assert.equal(caption.props['aria-live'], 'off', `${language}: intersection auto-play must keep aria-live="off"`)

      const buttons = descendants(root).filter(n => n.type === 'button')
      const [playBtn, nextBtn, replayBtn] = buttons

      // Replay playback keeps aria-live="off"
      replayBtn.props.onClick?.()
      await Vue.nextTick()
      assert.equal(caption.props['aria-live'], 'off', `${language}: playing caption must stay aria-live="off"`)

      // Manual stepping switches to aria-live="polite"
      nextBtn.props.onClick?.()
      await Vue.nextTick()
      assert.equal(caption.props['aria-live'], 'polite', `${language}: manual step should switch caption to aria-live="polite"`)

      // Resuming playback silences live region again
      playBtn.props.onClick?.()
      await Vue.nextTick()
      assert.equal(caption.props['aria-live'], 'off', `${language}: resuming play should return caption to aria-live="off"`)
    } finally {
      app.unmount()
    }
  })
}

test('LiveStatus debounces rapid message updates and cleans up timers', async t => {
  const { LiveStatus } = fixture('en-US')
  const msg = Vue.ref('Stage 1')
  const { host, root } = renderer()
  const app = host.createApp({
    setup: () => () => Vue.h(LiveStatus, { message: msg.value, debounce: 40 }),
  })
  app.mount(root)
  t.after(() => app.unmount())

  const statusNode = descendants(root).find(n => n.props?.role === 'status')
  assert.equal(text(statusNode), 'Stage 1')

  msg.value = 'Stage 2'
  await Vue.nextTick()
  assert.equal(text(statusNode), 'Stage 1', 'should wait for debounce window')

  msg.value = 'Stage 3'
  await Vue.nextTick()
  await new Promise(resolve => setTimeout(resolve, 65))
  await Vue.nextTick()
  assert.equal(text(statusNode), 'Stage 3', 'should settle on latest message after debounce')
})

test('calculator definition lists contain only dt/dd children inside dl wrapper divs and BeaconGrowthCalc exposes ARIA table roles', async () => {
  const { BeaconGrowthCalc, SageGrowthCalc, ChainsawBuilder } = fixture('zh-CN')
  for (const [name, Comp] of [
    ['BeaconGrowthCalc', BeaconGrowthCalc],
    ['SageGrowthCalc', SageGrowthCalc],
    ['ChainsawBuilder', ChainsawBuilder],
  ]) {
    const html = await renderToString(Vue.createSSRApp({ setup: () => () => Vue.h(Comp) }))
    const dlMatch = html.match(/<dl class="(?:bc|cb)-metrics">([\s\S]*?)<\/dl>/)
    assert.ok(dlMatch, `${name} should render metrics <dl>`)
    const dlInner = dlMatch[1]
    assert.match(dlInner, /<dd class="metric-note">/, `${name} should render metric notes as <dd class="metric-note">`)
    assert.doesNotMatch(dlInner, /<\/dd>\s*<small\b/, `${name} must not place <small> directly beside <dd> inside <dl>`)
  }

  const beaconHtml = await renderToString(Vue.createSSRApp({ setup: () => () => Vue.h(BeaconGrowthCalc) }))
  assert.match(beaconHtml, /<div class="bc-cd-list is-num-cols" role="table" aria-labelledby="bc-cd-heading">/)
  assert.match(beaconHtml, /<div class="bc-cd-head" role="row">/)
  assert.doesNotMatch(beaconHtml, /bc-cd-head[^>]*aria-hidden="true"/)
  assert.match(beaconHtml, /<span role="columnheader">/)
  assert.match(beaconHtml, /<span class="bc-row-name" role="rowheader">/)
  assert.match(beaconHtml, /<span class="bc-row-val" role="cell">/)
})

test('TierComparison exposes ARIA table roles without aria-hidden headers and supports button row selection', async t => {
  const { TierComparison } = fixture('zh-CN')
  const rows = [
    {
      id: 'alpha',
      name: '中天',
      tier1: '常态说明',
      tier2: '启迪说明',
      tier3: '天启说明',
      notes: '边界说明',
    },
    {
      id: 'beta',
      name: '月晕',
      tier1: '常态说明2',
      tier2: '启迪说明2',
      tier3: '天启说明2',
    },
  ]
  const activeId = Vue.ref('alpha')
  const selectedEvents = []
  const { host, root } = renderer()
  const app = host.createApp({
    setup: () => () => Vue.h(TierComparison, {
      rows,
      activeId: activeId.value,
      onSelect: id => {
        selectedEvents.push(id)
        activeId.value = id
      },
    }),
  })
  app.mount(root)
  t.after(() => app.unmount())

  const table = descendants(root).find(el => el.props.class === 'tier-table-shell')
  assert.equal(table?.props.role, 'table')
  const thead = descendants(root).find(el => el.props.class === 'tier-thead')
  assert.equal(thead?.props.role, 'row')
  assert.equal(thead?.props['aria-hidden'], undefined)
  const colHeaders = descendants(thead).filter(el => el.props.role === 'columnheader')
  assert.equal(colHeaders.length, 4)

  const selectButtons = descendants(root).filter(el => el.type === 'button' && el.props.class === 'tier-row-select')
  assert.equal(selectButtons.length, 2)
  assert.equal(selectButtons[0].props['aria-pressed'], true)
  assert.equal(selectButtons[1].props['aria-pressed'], false)

  selectButtons[1].props.onClick({ stopPropagation() {} })
  await Vue.nextTick()
  assert.deepEqual(selectedEvents, ['beta'])
  assert.equal(selectButtons[0].props['aria-pressed'], false)
  assert.equal(selectButtons[1].props['aria-pressed'], true)
})
