import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getTermPreview, termDescriptions } from '../.vitepress/data/term-previews.js'
import { getTermPreviewKey, termPreviewKeys } from '../.vitepress/data/term-preview-keys.js'
import { termDescriptionsEn } from '../.vitepress/data/term-previews-en.js'
import { linkMap, nounMap, officialTerms } from '../.vitepress/theme/components/icons.js'

test('termPreviewKeys stays in exact parity with termDescriptions and getTermPreview', () => {
  assert.deepEqual([...termPreviewKeys].sort(), Object.keys(termDescriptions).sort())
  for (const [label, icon] of [
    ['灵魂值系统', undefined],
    ['灵魂振荡', undefined],
    ['−0.2/s', 'soul'],
    ['+5', 'health'],
    ['没有这个词条', undefined],
    ['', undefined],
  ]) {
    assert.equal(getTermPreviewKey(label, icon), getTermPreview(label, icon)?.term ?? null)
  }
})

test('resource modifiers preview the resource rather than the literal numeric label', () => {
  for (const label of ['−0.2/s', '-0.2/s', '+30', '150']) {
    // Mathematical minus is used in authored prose as well as ASCII minus.
    const definition = getTermPreview(label, 'soul')
    assert.equal(definition?.term, '灵魂值')
    assert.match(definition.description, /资源/)
    assert.equal(definition.href, linkMap['灵魂值系统'])
  }
})

test('aliases have the same definition and destination while keeping the displayed term', () => {
  const alias = getTermPreview('灵魂振荡')
  const canonical = getTermPreview('灵魂震荡')
  assert.equal(alias.description, canonical.description)
  assert.equal(alias.href, canonical.href)
  assert.equal(alias.term, '灵魂振荡')
})

test('unknown terms and ordinary official numeric attributes keep their existing behavior', () => {
  assert.equal(getTermPreview('没有这个词条'), null)
  assert.equal(getTermPreview('+5', 'health'), null)
  assert.equal(getTermPreview(''), null)
})

test('Mangelune details report pulse damage and the debuffs on each volley hit', () => {
  const page = readFileSync(new URL('../mechanics/yue.md', import.meta.url), 'utf8')
    .replace(/<[^>]+>|\*\*/g, '')
  assert.match(page, /陨石未直接命中 \| 30 点 \|.*20～30 秒/)
  assert.match(page, /陷阱释放脉冲 \| 生命每秒流失 5 点 \|.*0\.8 秒/)
  assert.match(page, /三叉弹幕 \|.*50 物理 \+ 15 位面.*\[月光灼烧\]或\[位面实体降格\].*50%/)
})

test('all player-visible registry states have a preview and a detail anchor', () => {
  const states = [
    '月光灼烧', '月夷焦土', '完美复活', '灵魂震荡', '魂魄刻印', '位面实体降格',
    '死亡回归冷却', '灵魂裂痕', '闪萤', '芒伊月：近战模式', '兽化状态',
    '怨灵状态', '分头行动状态', '三个灵魂', '位面封锁', '轨道增援', '食物中毒',
    '花期未至', '彼世的光芒冷却', '体温恒定', '理智反转', '强壮搬运',
    '暗影协同', '虚影协同', '电锯轰鸣', '工作高效', '启迪强化', '天启强化'
  ]
  const page = readFileSync(new URL('../mechanics/statuses.md', import.meta.url), 'utf8')
  for (const term of states) {
    const definition = getTermPreview(term)
    assert.ok(definition, term)
    assert.equal(definition.href, '/mechanics/statuses.html#def-' + term)
    assert.ok(page.includes('[#' + term + ']'), 'missing detail: ' + term)
  }
  assert.equal(getTermPreview('芒伊月近战模式').href, '/mechanics/statuses.html#def-芒伊月：近战模式')
  assert.equal(termDescriptions['幻觉冷却'], undefined)
  assert.ok(!page.includes('_DETAIL -->'))
})

test('chainsaw marking mode, soul resource, and new canonical names resolve previews and links', () => {
  assert.equal(getTermPreview('刻印形态').href, '/mechanics/equipment.html#def-刻印形态')
  assert.equal(getTermPreview('灵魂值').href, '/mechanics/core.html#def-灵魂值系统')
  assert.equal(getTermPreview('芒式修补').href, '/mechanics/items.html#def-芒式修补')
  assert.equal(getTermPreview('芒式·修补').href, '/mechanics/items.html#def-芒式修补')
  assert.equal(getTermPreview('封印项圈-凝神').href, '/mechanics/equipment.html#def-封印项圈-凝神')
  assert.equal(getTermPreview('月项圈').href, '/mechanics/equipment.html#def-封印项圈-凝神')
  assert.equal(getTermPreview('恐惧具象·封印项圈').href, '/mechanics/equipment.html#def-恐惧具象·封印项圈')
  assert.equal(getTermPreview('暗项圈').href, '/mechanics/equipment.html#def-恐惧具象·封印项圈')
  assert.equal(getTermPreview('寄生幻影').href, '/mechanics/shadowmem.html#def-寄生幻影')
  assert.match(getTermPreview('被囚禁的虚影').description, /修补成功/)
  assert.match(getTermPreview('被侵蚀的虚影').description, /旧档遗留/)
  assert.match(getTermPreview('理智反转').description, /高理智发疯.*常规理智模式/)
  assert.match(getTermPreview('灵魂裂痕').description, /75%.*90%.*灵魂池/)
  assert.match(getTermPreview('魂魄刻印').description, /引爆方已损失的灵魂或生命.*闪萤/)
  assert.doesNotMatch(getTermPreview('魂魄刻印').description, /2R\/\(M\+R\)/)
  assert.match(getTermPreview('本源协调').description, /己方单位/)
  assert.match(getTermPreview('轨道增援').description, /240 秒.*到期自动消散/)
  assert.doesNotMatch(getTermPreview('轨道增援').description, /5%|引来月能激光/)
  assert.doesNotMatch(getTermPreview('亮茄盔甲-侵袭').description, /非亮茄/)
  assert.match(getTermPreview('亮茄盔甲-侵袭').description, /0\.85× 月亮.*原版月亮虚影除外/)
  assert.match(termDescriptionsEn['亮茄盔甲-侵袭'], /0\.85× Lunar damage taken.*vanilla lunar Gestalts excluded/)
  assert.doesNotMatch(getTermPreview('侵袭型虚影').description, /非亮茄|斩杀未死|生命上限/)
  assert.match(getTermPreview('侵袭型虚影').description, /原版月亮虚影除外.*梦魇／恐惧类影怪.*当前生命 ≤ 1000/)
  assert.match(termDescriptionsEn['侵袭型虚影'], /vanilla lunar Gestalts excluded.*≤1000 current HP/)
  assert.match(getTermPreview('修复型虚影').description, /3 码内 1 击.*重新冲锋/)
  assert.doesNotMatch(getTermPreview('修复型虚影').description, /全面战争/)
  assert.match(getTermPreview('启迪强化').description, /引导信标.*60 秒/)
  assert.doesNotMatch(getTermPreview('启迪强化').description, /换主时清除/)
  assert.match(getTermPreview('天启强化').description, /引导信标.*180 秒/)
  assert.doesNotMatch(getTermPreview('天启强化').description, /换主时清除/)
  assert.doesNotMatch(termDescriptionsEn['启迪强化'], /ownership change\)/)
  assert.doesNotMatch(termDescriptionsEn['天启强化'], /ownership change\)/)
  assert.match(getTermPreview('支援型修复虚影').description, /单次总计最多 8 只/)
  assert.match(termDescriptionsEn['支援型修复虚影'], /up to 8 total/)
  assert.match(getTermPreview('启迪陷阱-焦散').description, /直接砸中.*爆炸.*脉冲.*敲碎.*爆炸/)
  assert.match(termDescriptionsEn['启迪陷阱-焦散'], /direct hit.*pulses.*Mining/)
  assert.match(getTermPreview('常规型敌意虚影-耀斑').description, /近战挥击和三叉弹幕.*月光灼烧或位面实体降格/)
  assert.match(termDescriptionsEn['常规型敌意虚影-耀斑'], /melee swing.*three-way volley.*Lunar Burn or Planar Entity Downgrade/)
  assert.match(getTermPreview('W.A.R.B.I.S.盔甲-加速').description, /W\.A\.R\.B\.I\.S\.头戴齿轮/)
  assert.match(getTermPreview('W.A.R.B.I.S.盔甲-过载').description, /W\.A\.R\.B\.I\.S\.头戴齿轮/)
  assert.match(termDescriptionsEn['W.A.R.B.I.S.盔甲-加速'], /W\.A\.R\.B\.I\.S\. Head Gear/)
  assert.match(termDescriptionsEn['W.A.R.B.I.S.盔甲-过载'], /W\.A\.R\.B\.I\.S\. Head Gear/)
  assert.match(getTermPreview('位面实体降格').description, /24 秒/)
  assert.match(getTermPreview('友善的荒尹沐').description, /四阶成长/)
  assert.match(termDescriptionsEn['友善的荒尹沐'], /four-tier Shadow Level/)
  assert.match(getTermPreview('天基激光').description, /治疗 100 生命（不治疗亮茄植物）/)
  assert.match(getTermPreview('月能激光').description, /不治疗亮茄植物/)
  assert.match(getTermPreview('月能激光').description, /友军误伤与洞穴折减规则同天基激光/)
  assert.match(getTermPreview('跳劈').description, /2\.5 码/)
  assert.match(getTermPreview('蒙召').description, /60 秒 × 再充能倍率.*天赐临时装备/)
  assert.doesNotMatch(getTermPreview('蒙召').description, /含物品栏/)
  assert.match(termDescriptionsEn['蒙召'], /Godsend temporary gear timers on the follower/)
  assert.match(termDescriptionsEn['收回'], /Godsend temporary gear timers on the follower/)
  assert.match(getTermPreview('暗影负载').description, /生命每秒流失 0\.45 点.*25%/)
  assert.match(termDescriptionsEn['暗影负载'], /Health drops by 0\.45 per second.*25% Health/)
  assert.match(getTermPreview('月亮装备').description, /7 种常规月亮系护甲与头盔.*回到玩家物品栏/)
  assert.doesNotMatch(getTermPreview('月亮装备').description, /自动修复/)
  assert.match(getTermPreview('恐惧具象·封印项圈').description, /理智每分钟固定消耗 20 点.*分四档恢复灵魂/)
  assert.match(termDescriptionsEn['恐惧具象·封印项圈'], /fixed rate of 20 points per minute.*four Sanity tiers/)
  assert.match(getTermPreview('魂魄棋手').description, /复生生物种类数/)
  assert.match(termDescriptionsEn['魂魄棋手'], /Resurrected Types/)
  assert.doesNotMatch(termDescriptionsEn['怨灵状态'], /Soul Continuation/)
  assert.doesNotMatch(getTermPreview('闪萤').description, /^原名/)
  assert.doesNotMatch(getTermPreview('常规型敌意虚影-耀斑').description, /^原名/)
  assert.match(getTermPreview('别捣鼓了，回来！').description, /中断指派劳作/)
  assert.match(getTermPreview('食物').description, /生／熟芒芒肢体.*便携香料站/)
  assert.match(getTermPreview('藏食物').description, /25%/)
  assert.equal(getTermPreview('有灵魂的生物').href, '/mechanics/skilltree.html#mem_skill_soul_hand')
  assert.match(getTermPreview('有灵魂的生物').description, /暗影／梦魇生物.*所有发条生物/)
  assert.match(termDescriptionsEn['有灵魂的生物'], /shadow and nightmare creatures.*Clockworks/)
  assert.equal(getTermPreview('无灵魂生物'), null)
})

test('term-preview-events dispatches moveFocus for button activations and touch taps without blocking synthetic link clicks', () => {
  const listeners = new Map()
  const dispatched = []
  let hoverNone = false
  const win = {
    addEventListener: (type, listener) => listeners.set(type, listener),
    removeEventListener: () => {},
    matchMedia: () => ({ matches: hoverNone }),
    dispatchEvent: event => dispatched.push(event),
  }
  class FakeElement {
    constructor(tagName, term) {
      this.tagName = tagName
      this.dataset = { termPreview: term }
    }
    closest(selector) { return selector === '[data-term-preview]' ? this : null }
  }
  class FakeCustomEvent {
    constructor(type, init) { this.type = type; this.detail = init?.detail }
  }
  const source = readFileSync(new URL('../.vitepress/theme/term-preview-events.js', import.meta.url), 'utf8')
    .replace(/import\s*\{[^}]+\}\s*from\s*['"][^'"]+['"];?/, 'const { getTermPreviewKey } = dependencies;')
    .replace(/export\s+const\s+TERM_PREVIEW_EVENT/, 'const TERM_PREVIEW_EVENT')
    .replaceAll('import.meta.hot', 'undefined')
  new Function('dependencies', 'window', 'Element', 'CustomEvent', source)(
    { getTermPreviewKey }, win, FakeElement, FakeCustomEvent,
  )

  const pointerdown = listeners.get('pointerdown')
  const click = listeners.get('click')
  assert.ok(pointerdown && click)

  const makeEvent = (target, overrides = {}) => {
    const ev = {
      target, detail: 1, button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false,
      defaultPrevented: false, stopped: false,
      preventDefault() { this.defaultPrevented = true },
      stopImmediatePropagation() { this.stopped = true },
      ...overrides,
    }
    return ev
  }

  // 1. Keyboard activation (detail === 0) on a non-link <button> trigger dispatches moveFocus: true
  const btn = new FakeElement('BUTTON', '芒伊木')
  const kbBtnEvent = makeEvent(btn, { detail: 0 })
  click(kbBtnEvent)
  assert.equal(kbBtnEvent.defaultPrevented, true)
  assert.equal(kbBtnEvent.stopped, true)
  assert.deepEqual(dispatched.at(-1)?.detail, { element: btn, moveFocus: true })

  // 2. Mouse click on a linked <a> trigger is NOT intercepted
  pointerdown({ pointerType: 'mouse' })
  const link = new FakeElement('A', '灵魂值')
  const mouseLinkEvent = makeEvent(link, { detail: 1 })
  click(mouseLinkEvent)
  assert.equal(mouseLinkEvent.defaultPrevented, false)
  assert.equal(dispatched.length, 1)

  // 3. Touch tap on a linked <a> trigger intercepts and dispatches moveFocus: true
  pointerdown({ pointerType: 'touch' })
  const touchLinkEvent = makeEvent(link, { detail: 1 })
  click(touchLinkEvent)
  assert.equal(touchLinkEvent.defaultPrevented, true)
  assert.deepEqual(dispatched.at(-1)?.detail, { element: link, moveFocus: true })

  // 4. Synthetic original.click() (detail === 0) on <a> is NOT intercepted so ReturnCapsule works
  hoverNone = true
  const syntheticLinkEvent = makeEvent(link, { detail: 0 })
  click(syntheticLinkEvent)
  assert.equal(syntheticLinkEvent.defaultPrevented, false)
  assert.equal(dispatched.length, 2)
})

test('registered mod nouns have summaries instead of falling back to a native title', () => {
  const missing = Object.entries(nounMap)
    .filter(([, icon]) => !officialTerms.includes(icon))
    .filter(([term]) => !getTermPreview(term))
    .map(([term]) => term)
  assert.deepEqual(missing, [])
  assert.match(getTermPreview('凉拌脑花').description, /理智反转/)
  assert.equal(getTermPreview('凉拌脑花').href, '/mechanics/items.html#def-凉拌脑花')
  assert.match(getTermPreview('芒伊月').description, /月亮位面寄生/)
  assert.equal(getTermPreview('芒伊月').href, '/mechanics/yue.html#def-芒伊月')
})
