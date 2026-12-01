import test from 'node:test'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SECOND_PERSON_META, SECOND_PERSON_NODES, secondPersonDisplayText } from '../.vitepress/data/second-person-meta.js'
import { displayCharacters } from '../scripts/wiki-fonts.mjs'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))

test('Second Person nodes have 16 aligned bilingual entries with no Han leakage in English', () => {
  assert.equal(SECOND_PERSON_NODES.length, 16)
  for (const node of SECOND_PERSON_NODES) {
    assert.ok(node.id)
    assert.ok(node.trigger.zh && node.trigger.en, `${node.id}: trigger`)
    assert.ok(node.position.zh && node.position.en, `${node.id}: position`)
    assert.ok(node.highlight.zh && node.highlight.en, `${node.id}: highlight`)
    assert.equal(/\p{Script=Han}/u.test(node.trigger.en), false, `${node.id}: trigger.en has Han`)
    assert.equal(/\p{Script=Han}/u.test(node.position.en), false, `${node.id}: position.en has Han`)
    assert.equal(/\p{Script=Han}/u.test(node.highlight.en), false, `${node.id}: highlight.en has Han`)
    if (node.variants) {
      assert.equal(node.variants.zh.length, 3)
      assert.equal(node.variants.en.length, 3)
      for (const item of node.variants.en) {
        assert.equal(/\p{Script=Han}/u.test(item.label + item.text), false, `${node.id}: variant.en has Han`)
      }
    } else {
      assert.ok(node.line.zh && node.line.en, `${node.id}: line`)
      assert.equal(/\p{Script=Han}/u.test(node.line.en), false, `${node.id}: line.en has Han`)
    }
    if (node.unsaid) {
      assert.ok(node.unsaid.zh && node.unsaid.en, `${node.id}: unsaid`)
      assert.equal(/\p{Script=Han}/u.test(node.unsaid.en), false, `${node.id}: unsaid.en has Han`)
    }
  }
})

test('Second Person meta copy keeps English free of Han characters and avoids exclamation marks', () => {
  const voiceStrings = [
    SECOND_PERSON_META.cues.settings.zh,
    SECOND_PERSON_META.cues.settings.en,
    SECOND_PERSON_META.cues.detach.zh,
    SECOND_PERSON_META.cues.detach.en,
    SECOND_PERSON_META.cues.yue.zh,
    SECOND_PERSON_META.cues.yue.en,
    SECOND_PERSON_META.table.voiceConcealed.zh,
    SECOND_PERSON_META.table.voiceConcealed.en,
    SECOND_PERSON_META.table.voiceRevealed.zh,
    SECOND_PERSON_META.table.voiceRevealed.en,
  ]
  for (const text of voiceStrings) {
    assert.equal(/[！!]/.test(text), false, `Second Person voice should stay calm without exclamation: ${text}`)
  }
  const zhVoiceLines = [
    SECOND_PERSON_META.cues.settings.zh,
    SECOND_PERSON_META.cues.detach.zh,
    SECOND_PERSON_META.cues.yue.zh,
    SECOND_PERSON_META.table.voiceConcealed.zh,
    SECOND_PERSON_META.table.voiceRevealed.zh,
    ...SECOND_PERSON_NODES.flatMap(node => (node.variants ? node.variants.zh.map(v => v.text) : [node.line.zh])),
  ]
  for (const text of zhVoiceLines) {
    assert.equal(/我/.test(text), false, `Second Person zh voice should avoid first-person "我": ${text}`)
  }
  const enVoiceLines = [
    SECOND_PERSON_META.cues.settings.en,
    SECOND_PERSON_META.cues.detach.en,
    SECOND_PERSON_META.cues.yue.en,
    SECOND_PERSON_META.table.voiceConcealed.en,
    SECOND_PERSON_META.table.voiceRevealed.en,
    ...SECOND_PERSON_NODES.flatMap(node => (node.variants ? node.variants.en.map(v => v.text) : [node.line.en])),
  ]
  for (const text of enVoiceLines) {
    assert.equal(
      /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself)\b/.test(text),
      false,
      `Second Person en voice should avoid first-person pronouns: ${text}`
    )
  }
  const englishStrings = [
    SECOND_PERSON_META.cues.settings.en,
    SECOND_PERSON_META.cues.detach.en,
    SECOND_PERSON_META.cues.yue.en,
    SECOND_PERSON_META.table.summary.en,
    SECOND_PERSON_META.table.summaryNote.en,
    SECOND_PERSON_META.table.voiceConcealed.en,
    SECOND_PERSON_META.table.voiceRevealed.en,
    SECOND_PERSON_META.table.revealAll.en,
    SECOND_PERSON_META.table.revealCellHint.en,
    SECOND_PERSON_META.table.replay.en,
    ...SECOND_PERSON_META.table.headers.en,
    SECOND_PERSON_META.table.repeatLabel.once.en,
    SECOND_PERSON_META.table.repeatLabel.repeatable.en,
  ]
  for (const text of englishStrings) {
    assert.equal(/\p{Script=Han}/u.test(text), false, `English meta text contains Han: ${text}`)
  }
})

test('displayCharacters subset includes every glyph used by Second Person display prompts', () => {
  const displaySet = new Set(displayCharacters(root))
  for (const char of secondPersonDisplayText()) {
    assert.ok(displaySet.has(char), `Missing display glyph for Second Person prompt: ${char}`)
  }
})

test('Second Person metadata follows GLOSSARY rules and latest Lua triggers', () => {
  const byId = Object.fromEntries(SECOND_PERSON_NODES.map(node => [node.id, node]))
  assert.doesNotMatch(byId.understudy_full.unsaid.zh, /当前宿主/)
  assert.doesNotMatch(byId.understudy_full.unsaid.en, /current host/i)
  assert.match(byId.understudy_full.unsaid.zh, /替身生物/)
  assert.match(byId.corpse_butchered.highlight.zh, /电锯/)
  assert.match(byId.parasite_confirmed.position.zh, /屏幕右侧固定位/)
  assert.doesNotMatch(byId.parasite_confirmed.position.zh, /400/)
  assert.doesNotMatch(byId.parasite_confirmed.unsaid.zh, /升级后的尸体防腐核心/)
  assert.match(byId.parasite_confirmed.unsaid.zh, /用尸体防腐核心改造尸体也能直接驱散寄生/)
  assert.doesNotMatch(byId.tent_haunt.trigger.zh, /尚未转化/)
  assert.match(byId.tent_haunt.trigger.zh, /第 2 次及之后.*尚未展示过/)
  assert.match(byId.revive_offer.trigger.zh, /已绑定复活键.*紧随其后/)
  assert.doesNotMatch(byId.revive_offer.trigger.zh, /服务端|0\.6 秒/)
  assert.doesNotMatch(byId.shade_pickup.trigger.zh, /活动物品/)
  assert.doesNotMatch(byId.shade_pickup.trigger.en, /active item/i)
  assert.doesNotMatch(byId.first_ghost_detach.highlight.zh, /高亮/)
})
