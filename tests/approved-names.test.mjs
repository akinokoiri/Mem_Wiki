import test from 'node:test'
import assert from 'node:assert/strict'
import { AWAKENING, AWAKENING_CMD, LOCK_RULES, skillPresentation, skillTitle, startingSkills } from '../.vitepress/data/skill-presentation.js'
import { PLAN_B_SIDEBAR_GROUPS } from '../.vitepress/data/site-navigation.js'
import { SKILL_NODES } from '../.vitepress/data/skilltree.js'
import { termDescriptionsEn } from '../.vitepress/data/term-previews-en.js'
import { termTranslations } from '../.vitepress/data/terms-en.js'
import { uiTranslations } from '../.vitepress/data/ui-en.js'

test('approved names retain separate canonical identities', () => {
  assert.equal(termTranslations['启迪陷阱阵列'], 'Enlightened Strike Array')
  assert.equal(termTranslations['启迪陷阱'], 'Enlightened Trap')
  assert.equal(termTranslations['引导信标'], 'Guidance Beacon')
  assert.equal(termTranslations['替身面具'], "Understudy's Masque")
  assert.equal(termTranslations['芒手'], "Mangem's Hand")
  assert.equal(termTranslations['虚影侵蚀区'], 'Gestalt Erosion Zone')
  assert.equal(termTranslations['芒式修补'], 'Mangem Repair')
  assert.equal(termTranslations['芒式·修补'], 'Mangem Repair')
  assert.equal(termTranslations['封印项圈-凝神'], 'Seal Collar - Focus')
  assert.equal(termTranslations['恐惧具象·封印项圈'], 'Embodied Dread Seal Collar')
  assert.equal(termTranslations['寄生幻影'], 'Parasitic Phantom')
  assert.equal(termTranslations['芒伊月：近战模式'], 'Mangelune: Melee Mode')
  assert.equal(termTranslations['分头行动'], 'Head Out')
  assert.equal(termTranslations['分头行动状态'], 'Head Out')
  assert.equal(termTranslations['分头行动(友善的荒尹沐)'], 'Head Out (Friendly Mangmire)')
  assert.equal(termTranslations['四象离魂'], 'Soulfire Orbit')
  assert.equal(termTranslations['意识转移'], 'Hands-On')
  assert.equal(termTranslations['电锯惊魂'], 'Dreadsaw')
  assert.equal(termTranslations['电锯轰鸣'], 'Revved Up')
  assert.equal(termTranslations['敌意虚影·启迪'], 'Standard Inimical Gestalt - Flare')
  assert.equal(termTranslations['收回'], 'Ascension')
  assert.equal(termTranslations['暗影臣民'], 'Sanity Inversion')
  assert.equal(termTranslations['捕猎姿态'], 'Prowl')
  assert.equal(termTranslations['技能局内觉醒'], 'In-Game Skill Awakening')
  assert.equal(termTranslations['技能觉醒'], 'In-Game Skill Awakening')
  const yuePetNav = PLAN_B_SIDEBAR_GROUPS.flatMap(g => g.items).find(item => item.slug === 'yue-pet')
  assert.equal(yuePetNav?.en, 'Friendly Mangelune & Guidance Beacon')
})
test('Courage summary retains five percent of current progress in both languages', () => {
  const zh = AWAKENING.mem_skill_soul_lock_1
  assert.match(zh, /当前进度会损失 95%（仅保留 5%）/)
  assert.match(uiTranslations[zh], /loses 95% of current progress \(retaining 5%\)/)
})
test('all seven awakening locks use the linked skill name convention', () => {
  for (const id of Object.keys(LOCK_RULES)) {
    assert.match(uiTranslations[skillTitle(id)], / · Awakening Conditions$/)
  }
  assert.equal(uiTranslations[skillTitle('mem_skill_soul_lock_3')], 'Soulfire Orbit · Awakening Conditions')
})

test('all skill tree titles, descriptions, awakenings, and branch names have English UI keys', () => {
  for (const node of Object.values(SKILL_NODES)) {
    assert.ok(uiTranslations[node.title] || termTranslations[node.title], `missing EN title for ${node.id}`)
    assert.ok(uiTranslations[node.desc], `missing EN desc for ${node.id}`)
    assert.ok(uiTranslations[skillTitle(node.id)], `missing EN skillTitle for ${node.id}`)
  }
  for (const [id, text] of Object.entries(AWAKENING)) {
    assert.ok(uiTranslations[text], `missing EN awakening for ${id}`)
  }
  assert.equal(uiTranslations['局内查询：'], 'In-game check: ')
  assert.deepEqual(Object.keys(AWAKENING_CMD), Object.keys(LOCK_RULES))
  for (const [lockId, cmd] of Object.entries(AWAKENING_CMD)) {
    assert.ok(uiTranslations[cmd], `missing EN awakeningCmd for ${lockId}`)
    assert.doesNotMatch(uiTranslations[cmd], /\p{Script=Han}/u, `Han left in EN awakeningCmd for ${lockId}`)
    const skillId = SKILL_NODES[lockId].connects[0]
    assert.equal(skillPresentation(lockId).awakeningCmd, cmd)
    assert.equal(skillPresentation(skillId).awakeningCmd, cmd)
  }
  assert.equal(AWAKENING_CMD.mem_skill_soul_lock_3, '/mem 四象离魂 或 /mem sxlh')
  assert.equal(uiTranslations[AWAKENING_CMD.mem_skill_soul_lock_3], '/mem so or /mem sxlh')
  assert.equal(skillPresentation('mem_skill_soul_fire_1').awakeningCmd, undefined)
  for (const branch of startingSkills()) {
    assert.ok(uiTranslations[branch.category], `missing EN branch for ${branch.category}`)
  }
  assert.equal(uiTranslations['灵魂脉络'], 'Soul Veins')
  assert.equal(uiTranslations['本能异化'], 'Instinct Alienation')
  assert.equal(uiTranslations['升变：刻印 / 弃子'], 'Promote: Mark / Sacrifice')
})

test('final boss family names and specialized equipment preserve canonical keys', () => {
  assert.equal(termTranslations['芒伊月'], 'Mangelune')
  assert.equal(termTranslations['荒尹沐'], 'Mangmire')
  assert.equal(termTranslations['沐尹荒'], 'Erimgnam')
  assert.equal(termTranslations['友善的沐尹荒'], 'Friendly Erimgnam')
  assert.equal(termTranslations['W.A.R.B.I.S.盔甲-过载'], 'W.A.R.B.I.S. Armor - Overcharge')
  assert.equal(termTranslations['W.A.R.B.I.S.盔甲·启迪'], 'W.A.R.B.I.S. Armor - Overcharge')
  assert.equal(termTranslations['月光龙鳞甲-碎晶'], 'Moonglass Mail - Shatter')
  assert.equal(termTranslations['W.A.R.B.I.S.盔甲-加速'], 'W.A.R.B.I.S. Armor - Acceleration')
  assert.equal(termTranslations['亮茄盔甲-侵袭'], 'Brightshade Armor - Invasion')
  assert.equal(termTranslations['常规型敌意虚影-耀斑'], 'Standard Inimical Gestalt - Flare')
  assert.equal(termTranslations['增援型敌意虚影-耀斑'], 'Reinforcement Inimical Gestalt - Flare')
  assert.equal([..."Mangmire"].reverse().join('').toLowerCase(), 'Erimgnam'.toLowerCase())
  assert.match(termDescriptionsEn['月亮位面寄生'], /\bIncursive Gestalt\b/)
  assert.doesNotMatch(termDescriptionsEn['替身面具'], /\b(?:host|lives|splits)\b/i)
})
