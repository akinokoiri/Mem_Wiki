// Defaults from mem_plus. Presets use the installed DST scripts/tuning.lua:
// SPIDER_DAMAGE=20, KNIGHT_DAMAGE=40, BEARGER_DAMAGE=175;
// prefabs/bearger.lua applies playerdamagepercent=.5 => 87.5 against players.
export const initialResources = Object.freeze({ health: 75, sanity: 200, soul: 150 })

// Tiered actual-paid multipliers from mem_plus/scripts/modules/mem_combat_sys.lua:
// REDEYE_GUTS_SOUL_MULT = 2.5, REDEYE_GUTS_SANITY_MULT = 5.0 (no large-hit discount).
export const SOUL_CONTINUATION_MULT = 2.5
export const SANITY_CONTINUATION_MULT = 5.0

export const damagePresets = Object.freeze([
  { id: 'spider', label: '蜘蛛', damage: 20 },
  { id: 'knight', label: '发条骑士', damage: 40 },
  { id: 'bearger', label: '熊獾', damage: 87.5 }
])

export function soulNeededForOverflow(overflow) {
  return Math.max(0, overflow) * SOUL_CONTINUATION_MULT
}

export function sanityNeededForOverflow(overflow) {
  return Math.max(0, overflow) * SANITY_CONTINUATION_MULT
}

// GetBerserkMultiplier in mem_combat_sys.lua: the same multiplier applies
// to outgoing attacks and incoming combat damage while in redeye form.
export function berserkMultiplier(sanity, numbLevel = 0) {
  const sanityRatio = Math.max(0, Math.min(1, sanity / initialResources.sanity))
  return 1 + (0.5 + 0.15 * numbLevel) * (1 - sanityRatio)
}

// Ordinary armour absorbs a percentage before the external damage-taken
// multiplier in DST's combat:GetAttacked. Model a fixed effective rate here.
export function damageAfterReduction(baseDamage, reductionPercent = 0) {
  const reduction = Math.max(0, Math.min(100, reductionPercent))
  return Math.max(0, baseDamage) * ((100 - reduction) / 100)
}

export function simulateAttack(
  resources,
  baseDamage,
  { applyBerserk = true, numbLevel = 0, reductionPercent = 0, soulLocked = false, sanityLocked = false } = {}
) {
  // Snapshot sanity before paying any continuation cost. The lower sanity
  // after this hit affects only the next attack; there is no elapsed-time tick.
  const damageMultiplier = applyBerserk ? berserkMultiplier(resources.sanity, numbLevel) : 1
  const effectiveReduction = Math.max(0, Math.min(100, reductionPercent))
  const reducedDamage = damageAfterReduction(baseDamage, effectiveReduction)
  return {
    ...simulateHit(resources, reducedDamage * damageMultiplier, { soulLocked, sanityLocked }),
    baseDamage, reducedDamage, reductionPercent: effectiveReduction,
    damageMultiplier, applyBerserk, numbLevel,
    sanityPercent: resources.sanity / initialResources.sanity * 100
  }
}

// Mirrors RedeyeHealthDeltaModifier in mem_plus/scripts/modules/mem_combat_sys.lua
// using the exact same IEEE-754 double-precision operation order as Lua 5.1.
// Damage is the final health loss input; no armour or berserk multiplier is applied.
// Pays 2.5x actual Soul first, then converts remaining overflow at 5.0x actual Sanity.
// Locked/non-deductible pools pay 0 and let uncovered overflow penetrate the 1 HP lock.
export function simulateHit(resources, damage, { soulLocked = false, sanityLocked = false } = {}) {
  const before = { ...resources }
  const after = { ...before }
  const result = {
    before, after, damage, overflow: 0,
    soulLost: 0, soulCovered: 0,
    sanityLost: 0, sanityCovered: 0,
    uncoveredOverflow: 0,
    healthLost: 0, continued: false,
    soulLocked, sanityLocked,
    dead: before.health <= 0, ignored: before.health <= 0 || damage <= 0
  }
  if (result.ignored) return result

  if (before.health - damage > 0) {
    after.health = before.health - damage
  } else {
    result.continued = true
    const healthDeduct = Math.max(0, before.health - 1)
    result.overflow = damage - healthDeduct
    let remainingOverflow = result.overflow

    if (remainingOverflow > 0 && !soulLocked && before.soul > 0) {
      const neededSoul = soulNeededForOverflow(remainingOverflow)
      const requestedSoul = Math.min(before.soul, neededSoul)
      after.soul = Math.max(0, before.soul - requestedSoul)
      const paidSoul = Math.min(requestedSoul, Math.max(0, before.soul - after.soul))
      result.soulLost = paidSoul
      if (paidSoul >= neededSoul) {
        result.soulCovered = remainingOverflow
        remainingOverflow = 0
      } else {
        result.soulCovered = paidSoul / SOUL_CONTINUATION_MULT
        remainingOverflow = remainingOverflow - result.soulCovered
      }
    }

    let actualHpDeduct = healthDeduct

    if (remainingOverflow > 0 && !sanityLocked && before.sanity > 0) {
      const neededSanity = sanityNeededForOverflow(remainingOverflow)
      const requestedSanity = Math.min(before.sanity, neededSanity)
      after.sanity = Math.max(0, before.sanity - requestedSanity)
      const paidSanity = Math.min(requestedSanity, Math.max(0, before.sanity - after.sanity))
      result.sanityLost = paidSanity
      if (paidSanity >= neededSanity) {
        result.sanityCovered = remainingOverflow
        remainingOverflow = 0
      } else {
        result.sanityCovered = paidSanity / SANITY_CONTINUATION_MULT
        remainingOverflow = remainingOverflow - result.sanityCovered
      }
    }

    if (remainingOverflow < 0) remainingOverflow = 0
    result.uncoveredOverflow = remainingOverflow

    if (remainingOverflow > 0) {
      actualHpDeduct = actualHpDeduct + remainingOverflow
    }

    after.health = actualHpDeduct === 0 ? before.health : Math.max(0, before.health - actualHpDeduct)
  }
  result.healthLost = before.health - after.health
  result.dead = after.health <= 0
  return result
}
