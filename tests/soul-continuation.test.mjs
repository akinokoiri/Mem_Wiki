import test from 'node:test'
import assert from 'node:assert/strict'
import {
  SANITY_CONTINUATION_MULT,
  SOUL_CONTINUATION_MULT,
  berserkMultiplier,
  damagePresets,
  initialResources,
  sanityNeededForOverflow,
  simulateAttack,
  simulateHit,
  soulNeededForOverflow,
} from '../.vitepress/data/soul-continuation.js'

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} != ${expected}`)

test('the three official player-damage presets and normal nonfatal hit', () => {
  assert.deepEqual(damagePresets.map(p => p.damage), [20, 40, 87.5])
  assert.equal(SOUL_CONTINUATION_MULT, 2.5)
  assert.equal(SANITY_CONTINUATION_MULT, 5.0)
  const hit = simulateHit(initialResources, 20)
  assert.deepEqual(hit.after, { health: 55, sanity: 200, soul: 150 })
  assert.equal(hit.continued, false)
  assert.deepEqual(initialResources, { health: 75, sanity: 200, soul: 150 })
})

test('a hit exactly equal to health intercepts one point of overflow at 2.5x soul', () => {
  const hit = simulateHit({ health: 20, soul: 10, sanity: 10 }, 20)
  assert.equal(hit.after.health, 1)
  assert.equal(hit.overflow, 1)
  near(hit.soulLost, 2.5)
  near(hit.soulCovered, 1)
  assert.equal(hit.after.sanity, 10)
  assert.equal(hit.uncoveredOverflow, 0)
  assert.equal(hit.dead, false)
})

test('tiered multipliers match 2.5x soul (150 -> 60 HP) and 5.0x sanity (200 -> 40 HP)', () => {
  near(soulNeededForOverflow(60), 150)
  near(sanityNeededForOverflow(40), 200)
  const surviveMax = simulateHit(initialResources, 174)
  assert.equal(surviveMax.overflow, 100)
  near(surviveMax.soulLost, 150)
  near(surviveMax.soulCovered, 60)
  near(surviveMax.sanityLost, 200)
  near(surviveMax.sanityCovered, 40)
  assert.equal(surviveMax.after.health, 1)
  assert.equal(surviveMax.dead, false)

  const fatal = simulateHit(initialResources, 175)
  assert.equal(fatal.overflow, 101)
  near(fatal.uncoveredOverflow, 1)
  assert.equal(fatal.after.health, 0)
  assert.equal(fatal.dead, true)
})

test('overflow pays 2.5x soul first, then converts remaining overflow at 5.0x sanity', () => {
  // health 11 -> 1 (10 real), overflow 10.
  // 10 soul covers 4 overflow; remaining 6 overflow costs 30 sanity.
  const hit = simulateHit({ health: 11, soul: 10, sanity: 40 }, 20)
  assert.equal(hit.after.health, 1)
  assert.equal(hit.after.soul, 0)
  near(hit.soulCovered, 4)
  near(hit.sanityLost, 30)
  near(hit.sanityCovered, 6)
  near(hit.after.sanity, 10)
  assert.equal(hit.uncoveredOverflow, 0)
})

test('insufficient resources return uncovered overflow to health, including fractional survival', () => {
  // overflow 10: 10 soul covers 4, 27.5 sanity covers 5.5 -> 0.5 uncovered -> 0.5 HP survives
  const alive = simulateHit({ health: 11, soul: 10, sanity: 27.5 }, 20)
  near(alive.uncoveredOverflow, 0.5)
  near(alive.after.health, 0.5)
  assert.equal(alive.dead, false)

  // overflow 10: 10 soul covers 4, 25 sanity covers 5 -> 1.0 uncovered -> dies
  const dead = simulateHit({ health: 11, soul: 10, sanity: 25 }, 20)
  near(dead.uncoveredOverflow, 1)
  assert.equal(dead.after.health, 0)
  assert.equal(dead.dead, true)
  assert.deepEqual(dead.after, { health: 0, soul: 0, sanity: 0 })
})

test('locked or non-deductible resource pools pay zero and let uncovered overflow penetrate fatally', () => {
  // Sanity locked: 10 soul covers 4 of 10 overflow; 6 uncovered penetrates and kills despite 200 sanity
  const sanityLockedHit = simulateHit({ health: 11, soul: 10, sanity: 200 }, 20, { sanityLocked: true })
  assert.equal(sanityLockedHit.soulLost, 10)
  assert.equal(sanityLockedHit.sanityLost, 0)
  assert.equal(sanityLockedHit.after.sanity, 200)
  near(sanityLockedHit.uncoveredOverflow, 6)
  assert.equal(sanityLockedHit.dead, true)

  // Soul locked: falls through directly to sanity at 5.0x (10 overflow -> 50 sanity)
  const soulLockedHit = simulateHit({ health: 11, soul: 150, sanity: 60 }, 20, { soulLocked: true })
  assert.equal(soulLockedHit.soulLost, 0)
  assert.equal(soulLockedHit.after.soul, 150)
  near(soulLockedHit.sanityLost, 50)
  assert.equal(soulLockedHit.after.health, 1)
  assert.equal(soulLockedHit.dead, false)

  // Locked pool with partial penetration (< 1 HP uncovered) still survives
  const survivePartialLock = simulateHit({ health: 1, soul: 2.5, sanity: 200 }, 1.5, { sanityLocked: true })
  near(survivePartialLock.uncoveredOverflow, 0.5)
  near(survivePartialLock.after.health, 0.5)
  assert.equal(survivePartialLock.dead, false)
})

test('exact IEEE-754 Lua survival boundaries keep tiny positive health and zero-deduction health alive', () => {
  // Matches Lua Health:DoDelta: 1 HP, 2.5 soul, sanity locked, 1.9999999999995 dmg -> ~5e-13 HP survives
  const tinySurvive = simulateHit({ health: 1, soul: 2.5, sanity: 200 }, 1.9999999999995, { sanityLocked: true })
  assert.ok(tinySurvive.after.health > 0 && tinySurvive.after.health < 1e-12)
  assert.equal(tinySurvive.dead, false)

  // Matches Lua Health:DoDelta: 1 HP, 2.5 soul, sanity locked, 1.999999999999999 dmg -> ~1.11e-15 HP survives
  const ultraTinySurvive = simulateHit({ health: 1, soul: 2.5, sanity: 200 }, 1.999999999999999, { sanityLocked: true })
  assert.ok(ultraTinySurvive.after.health > 0 && ultraTinySurvive.after.health < 2e-15)
  assert.equal(ultraTinySurvive.dead, false)

  // Fully covered hit at sub-1e-15 health (2^-51 HP, 2.5 soul, 1 damage) deducts 0 HP and must stay alive
  const subMinHealth = 2 ** -51
  const zeroDeductSurvive = simulateHit({ health: subMinHealth, soul: 2.5, sanity: 200 }, 1)
  assert.equal(zeroDeductSurvive.healthLost, 0)
  assert.equal(zeroDeductSurvive.after.health, subMinHealth)
  assert.equal(zeroDeductSurvive.dead, false)

  // Lua read-back paid diff (requested -> after -> min(requested, before - after)):
  // 1 HP, 7 soul, sanity locked, taking 1.09 then 2.71 reaches exact 0 HP and dies on hit 2
  const firstHit = simulateHit({ health: 1, soul: 7, sanity: 200 }, 1.09, { sanityLocked: true })
  assert.equal(firstHit.dead, false)
  const secondHit = simulateHit(firstHit.after, 2.71, { sanityLocked: true })
  assert.equal(secondHit.after.health, 0)
  assert.equal(secondHit.dead, true)
})

test('successive hits keep precision and use remaining resources; death freezes hits', () => {
  // Hit 1: 1 HP, 60 soul, 50 sanity, 20 damage -> 20 overflow -> 50 soul spent, 10 soul left
  const first = simulateHit({ health: 1, soul: 60, sanity: 50 }, 20)
  near(first.after.soul, 10)
  assert.equal(first.after.health, 1)
  assert.equal(first.dead, false)
  // Hit 2: 20 overflow -> 10 soul covers 4, 50 sanity covers 10 -> 6 uncovered -> dies
  const second = simulateHit(first.after, 20)
  assert.deepEqual(second.after, { health: 0, soul: 0, sanity: 0 })
  assert.equal(second.dead, true)
  const third = simulateHit(second.after, 20)
  assert.equal(third.ignored, true)
  assert.deepEqual(third.after, second.after)
})

test('health below one is never raised by the interception', () => {
  const hit = simulateHit({ health: 0.5, soul: 100, sanity: 100 }, 20)
  assert.equal(hit.after.health, 0.5)
  assert.equal(hit.healthLost, 0)
  near(hit.soulLost, 50)
  assert.equal(hit.dead, false)
})

test('all numb levels agree with the documented sanity examples and endpoints', () => {
  const halfSanity = [1.25, 1.325, 1.4, 1.475]
  const zeroSanity = [1.5, 1.65, 1.8, 1.95]
  for (let level = 0; level <= 3; level++) {
    near(berserkMultiplier(100, level), halfSanity[level])
    near(berserkMultiplier(0, level), zeroSanity[level])
    assert.equal(berserkMultiplier(200, level), 1)
  }
})

test('berserk is enabled by default and can turn a nonfatal preset into a lethal hit', () => {
  const state = { health: 24, soul: 100, sanity: 100 }
  const enabled = simulateAttack(state, 20)
  assert.equal(enabled.damage, 25)
  assert.equal(enabled.damageMultiplier, 1.25)
  assert.equal(enabled.overflow, 2)
  near(enabled.soulLost, 5)
  assert.equal(enabled.after.health, 1)
  assert.equal(enabled.continued, true)
  const disabled = simulateAttack(state, 20, { applyBerserk: false, numbLevel: 3 })
  assert.equal(disabled.damage, 20)
  assert.equal(disabled.damageMultiplier, 1)
  assert.equal(disabled.after.health, 4)
  assert.equal(disabled.continued, false)
})

test('selected numb level changes the damage applied, not just the displayed multiplier', () => {
  const hit = simulateAttack({ health: 75, sanity: 100, soul: 150 }, 20, { numbLevel: 3 })
  assert.equal(hit.damage, 29.5)
  assert.equal(hit.after.health, 45.5)
})

test('sanity paid by a hit changes only the next attack and keeps full precision', () => {
  // Hit 1: sanity 150 (75% -> 1.125x), base 20 -> 22.5 damage -> 22.5 overflow -> 112.5 sanity paid -> 37.5 left
  const first = simulateAttack({ health: 1, sanity: 150, soul: 0 }, 20)
  assert.equal(first.sanityPercent, 75)
  near(first.damageMultiplier, 1.125)
  near(first.damage, 22.5)
  near(first.sanityLost, 112.5)
  near(first.after.sanity, 37.5)
  assert.equal(first.after.health, 1)
  // Hit 2: sanity 37.5 (18.75% -> 1.40625x), base 4 -> 5.625 damage -> 28.125 sanity -> 9.375 left
  const second = simulateAttack(first.after, 4)
  near(second.damageMultiplier, 1.40625)
  near(second.damage, 5.625)
  near(second.sanityLost, 28.125)
  near(second.after.sanity, 9.375)
  assert.equal(second.after.health, 1)
  assert.equal(second.after.soul, 0)
})

test('custom base damage is reduced before berserk and continuation', () => {
  // 100 base, 80% armour, half sanity: 20 remaining × 1.25 = 25.
  // At 20 HP this overflows by 6, costing 6 × 2.5 = 15 soul.
  const hit = simulateAttack({ health: 20, sanity: 100, soul: 50 }, 100, { reductionPercent: 80 })
  near(hit.reducedDamage, 20)
  near(hit.damage, 25)
  near(hit.overflow, 6)
  near(hit.soulLost, 15)
  assert.equal(hit.after.health, 1)
  assert.equal(hit.after.soul, 35)
  assert.equal(hit.after.sanity, 100)
})

test('reduction still applies with berserk off and supports fractional custom damage', () => {
  const hit = simulateAttack(initialResources, 123.45, { applyBerserk: false, numbLevel: 3, reductionPercent: 75 })
  near(hit.damage, 30.8625)
  near(hit.after.health, 44.1375)
  assert.equal(hit.damageMultiplier, 1)
  assert.equal(hit.continued, false)
})

test('full absorption causes no resource loss, including at one health', () => {
  const state = { health: 1, sanity: 50, soul: 5 }
  const hit = simulateAttack(state, 1000, { numbLevel: 3, reductionPercent: 100 })
  assert.equal(hit.damage, 0)
  assert.equal(hit.ignored, true)
  assert.equal(hit.continued, false)
  assert.deepEqual(hit.after, state)
})

test('reduction can prevent continuation or death and is shared by presets', () => {
  const state = { health: 20, sanity: 0, soul: 0 }
  const unarmoured = simulateAttack(state, damagePresets[2].damage)
  assert.equal(unarmoured.dead, true)
  const armoured = simulateAttack(state, damagePresets[2].damage, { reductionPercent: 90 })
  near(armoured.damage, 13.125)
  near(armoured.after.health, 6.875)
  assert.equal(armoured.continued, false)
  assert.equal(armoured.dead, false)
})
