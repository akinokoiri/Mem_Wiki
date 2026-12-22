<script setup>
import { useWikiLocale } from '../../data/locale.js'
const { t, isEnglish } = useWikiLocale()
import { computed, nextTick, ref } from 'vue'
import { withBase } from 'vitepress'
import { berserkMultiplier, damageAfterReduction, damagePresets, initialResources, simulateAttack } from '../../data/soul-continuation.js'
import { focusProgrammatically } from '../focus-utils.js'

const resetButton = ref(null)

const resources = ref({ ...initialResources })
const lastHit = ref(null)
const hitCount = ref(0)
const feedbackKey = ref(0)
const applyBerserk = ref(true)
const numbLevel = ref(0)
const soulLocked = ref(false)
const sanityLocked = ref(false)
const attackOptions = ref({ customDamage: 100, reductionPercent: 0 })
// Meter colours match the in-game soul, sanity and health badges.
const stats = [
  { id: 'soul', label: '灵魂值', max: 150, colour: '#689ca7' },
  { id: 'sanity', label: '理智值', max: 200, colour: '#e87b0f' },
  { id: 'health', label: '生命值', max: 75, colour: '#ae1515' }
]
const isDead = computed(() => resources.value.health <= 0)
const sanityPercent = computed(() => resources.value.sanity / initialResources.sanity * 100)
const currentMultiplier = computed(() => applyBerserk.value ? berserkMultiplier(resources.value.sanity, numbLevel.value) : 1)
const asset = name => withBase(`/ui/soul-continuation/${name}.webp`)
const display = value => value > 0 && value < 0.01 ? '<0.01' : Number(value.toFixed(2)).toString()
const inputDisplay = value => Number(value.toFixed(value > 0 && value < 0.01 ? 6 : 2))
const displayMultiplier = value => Number(value.toFixed(3)).toString()
const actualDamage = baseDamage => damageAfterReduction(baseDamage, attackOptions.value.reductionPercent) * currentMultiplier.value
const lost = stat => lastHit.value?.[`${stat}Lost`] || 0
const liquidCut = stat => {
  // Exported liquid alpha bounds are y=43..149 on a shared 192px canvas.
  const percent = resources.value[stat.id] / stat.max
  return `${(149 - 106 * percent) / 192 * 100}%`
}

function setResource(stat, event) {
  // Blur also commits edits made without a native change event. Merely focusing
  // an unchanged rounded value must not round the simulation's internal state.
  if (event.type === 'blur' && event.target.value === String(inputDisplay(resources.value[stat.id]))) return
  const value = event.target.valueAsNumber
  if (!Number.isFinite(value)) {
    event.target.value = inputDisplay(resources.value[stat.id])
    return
  }
  const next = Math.max(0, Math.min(stat.max, value))
  resources.value = { ...resources.value, [stat.id]: next }
  event.target.value = next
  clearFeedback()
}

function clearFeedback() {
  lastHit.value = null
  hitCount.value = 0
  feedbackKey.value++
}

function setAttackOption(key, event) {
  if (event.type === 'blur' && event.target.value === String(attackOptions.value[key])) return
  const value = event.target.valueAsNumber
  if (!Number.isFinite(value)) {
    event.target.value = attackOptions.value[key]
    return
  }
  const max = key === 'reductionPercent' ? 100 : Number.MAX_SAFE_INTEGER
  const next = Math.max(0, Math.min(max, value))
  attackOptions.value = { ...attackOptions.value, [key]: next }
  event.target.value = next
  clearFeedback()
}

function hit(preset) {
  if (isDead.value) return
  const result = simulateAttack(resources.value, preset.damage, {
    applyBerserk: applyBerserk.value,
    numbLevel: numbLevel.value,
    reductionPercent: attackOptions.value.reductionPercent,
    soulLocked: soulLocked.value,
    sanityLocked: sanityLocked.value
  })
  lastHit.value = { ...result, attacker: preset.label }
  resources.value = result.after
  hitCount.value++
  feedbackKey.value++
  if (isDead.value) {
    nextTick(() => {
      focusProgrammatically(resetButton.value)
    })
  }
}

function reset() {
  resources.value = { ...initialResources }
  clearFeedback()
}
</script>

<template>
  <section id="灵魂续行演示" class="soul-simulator" :aria-label="t('怨灵锁 1 血受伤演示')">
    <header class="sim-header">
      <div>
        <p class="sim-title">{{ t("怨灵锁 1 血 · 受伤演示") }}</p>
      </div>
      <button ref="resetButton" type="button" class="reset-button" :title="t('恢复三项资源，保留伤害与减伤设置')" @click="reset">{{ t("重置") }}</button>
    </header>

    <div class="sim-resources">
      <div v-for="stat in stats" :key="stat.id" class="stat-control" :style="{ '--stat-colour': stat.colour }">
        <div class="badge" aria-hidden="true">
          <img class="badge-layer" loading="lazy" :src="asset('backing')" alt="" width="192" height="192" />
          <img class="badge-layer badge-liquid" loading="lazy" :src="asset(`${stat.id}-fill`)" :style="{ clipPath: `inset(${liquidCut(stat)} 0 0 0)` }" alt="" width="192" height="192" />
          <img class="badge-layer" loading="lazy" :src="asset('frame')" alt="" width="192" height="192" />
          <img class="badge-layer" loading="lazy" :src="asset(`${stat.id}-icon`)" alt="" width="192" height="192" />
          <span v-if="lost(stat.id) > 0" :key="feedbackKey" class="badge-loss">−{{ display(lost(stat.id)) }}</span>
        </div>
        <label class="stat-label" :for="`continuation-${stat.id}`">{{ t(stat.label) }}</label>
        <div class="stat-amount">
          <input :id="`continuation-${stat.id}`" type="number" inputmode="decimal" :value="inputDisplay(resources[stat.id])" min="0" :max="stat.max" step="any" @change="setResource(stat, $event)" @blur="setResource(stat, $event)" @keydown.enter="setResource(stat, $event)" />
          <span>/ {{ stat.max }}</span>
        </div>
        <input class="stat-slider" type="range" :aria-label="isEnglish ? `Adjust ${t(stat.label)}` : `调整${stat.label}`" :value="resources[stat.id]" min="0" :max="stat.max" step="0.1" @input="setResource(stat, $event)" />
      </div>
    </div>

    <div class="sim-conditions">
      <label class="condition-switch">
        <input v-model="applyBerserk" type="checkbox" role="switch" @change="clearFeedback" />
        {{ t("计入怨灵承伤倍率") }}
      </label>
      <label class="condition-switch">
        <input v-model="soulLocked" type="checkbox" role="switch" @change="clearFeedback" />
        {{ t("锁定灵魂（模拟无法扣魂）") }}
      </label>
      <label class="condition-switch">
        <input v-model="sanityLocked" type="checkbox" role="switch" @change="clearFeedback" />
        {{ t("锁定理智（模拟无法扣理智）") }}
      </label>
      <label class="skill-option">
        {{ t("逐渐麻木") }}
        <select v-model.number="numbLevel" :aria-label="t('逐渐麻木等级')" :disabled="!applyBerserk" @change="clearFeedback">
          <option :value="0">{{ t("未学习") }}</option>
          <option :value="1">{{ t("一级") }}</option>
          <option :value="2">{{ t("二级") }}</option>
          <option :value="3">{{ t("三级") }}</option>
        </select>
      </label>
    </div>
    <div class="reduction-control">
      <label for="continuation-reduction">{{ t("减伤率") }}</label>
      <div class="option-amount">
        <input id="continuation-reduction" type="number" inputmode="decimal" :value="attackOptions.reductionPercent" min="0" max="100" step="any" @change="setAttackOption('reductionPercent', $event)" @blur="setAttackOption('reductionPercent', $event)" @keydown.enter="setAttackOption('reductionPercent', $event)" />
        <span>%</span>
      </div>
      <input type="range" :aria-label="t('调整减伤率')" :value="attackOptions.reductionPercent" min="0" max="100" step="0.1" @input="setAttackOption('reductionPercent', $event)" />
      <small>{{ t("多件普通护甲取最高减伤率，不相加。") }}</small>
    </div>
    <div class="attacks-header">
      <p class="multiplier-readout" aria-live="polite">{{ t("下一击：理智") }} {{ display(sanityPercent) }}{{ t("% · 承伤") }} <strong>×{{ displayMultiplier(currentMultiplier) }}</strong><span v-if="!applyBerserk">{{ t("（未计入易伤）") }}</span> {{ t("· 减伤") }} {{ display(attackOptions.reductionPercent) }}%</p>
      <p class="sim-action-prompt">
        <svg class="prompt-icon" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
          <path d="M9.2 1.5L3.8 8.7h4l-1 5.8 5.4-7.2h-4l1-5.8z" fill="currentColor" />
        </svg>
        <span>{{ t("点一下，承受一次伤害") }}</span>
      </p>
    </div>

    <div class="sim-attacks" role="group" :aria-label="t('伤害预设')">
      <button v-for="preset in damagePresets" :key="preset.id" type="button" class="attack-button" :disabled="isDead" @click="hit(preset)">
        <span class="attacker-name">{{ t(preset.label) }}</span>
        <span class="attacker-damage">{{ display(actualDamage(preset.damage)) }} <small>{{ t("点伤害") }}</small></span>
        <small class="attack-base">
          <span>{{ t("基础") }} {{ preset.damage }}</span>
          <svg class="attack-cue" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
            <path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </small>
      </button>
    </div>

    <div class="custom-attack">
      <label for="continuation-custom-damage">{{ t("自定义基础伤害") }}</label>
      <div class="option-amount">
        <input id="continuation-custom-damage" type="number" inputmode="decimal" :value="attackOptions.customDamage" min="0" :max="Number.MAX_SAFE_INTEGER" step="any" @change="setAttackOption('customDamage', $event)" @blur="setAttackOption('customDamage', $event)" @keydown.enter="setAttackOption('customDamage', $event)" />
        <span>{{ t("点") }}</span>
      </div>
      <button type="button" class="attack-button custom-hit-button" :disabled="isDead" @click="hit({ label: '自定义', damage: attackOptions.customDamage })">
        <span class="attacker-name">{{ t("受伤一次") }}</span>
        <span class="attacker-damage">{{ display(actualDamage(attackOptions.customDamage)) }} <small>{{ t("点伤害") }}</small></span>
      </button>
    </div>

    <div class="sim-result" role="status" aria-live="polite" aria-atomic="true" :class="{ 'result-dead': isDead }">
      <template v-if="lastHit">
        <div class="result-heading">
          <span>{{ t("第") }} {{ hitCount }} {{ t("次受击 ·") }} {{ t(lastHit.attacker) }}</span>
          <strong>{{ lastHit.dead ? t('已死亡') : lastHit.damage <= 0 ? t('未受伤 · 存活') : lastHit.continued ? t('触发锁 1 血 · 存活') : t('普通受伤 · 存活') }}</strong>
        </div>
        <p class="hit-detail"><template v-if="lastHit.applyBerserk">{{ t("受击前理智") }} {{ display(lastHit.sanityPercent) }}%{{ isEnglish ? ': ' : '：' }}</template>{{ t("基础") }} {{ display(lastHit.baseDamage) }} {{ t("→ 减伤") }} {{ display(lastHit.reductionPercent) }}{{ t("% 后") }} {{ display(lastHit.reducedDamage) }} {{ t("→ 承伤 ×") }}{{ displayMultiplier(lastHit.damageMultiplier) }} {{ t("→ 实际") }} {{ display(lastHit.damage) }} {{ t("点伤害。") }}</p>
        <p class="hit-summary">{{ t("受击") }} {{ display(lastHit.damage) }} {{ t("→ 生命 −") }}{{ display(lastHit.healthLost) }}<template v-if="lastHit.soulLost > 0"> {{ t("→ 灵魂 −") }}{{ display(lastHit.soulLost) }}</template><template v-if="lastHit.sanityLost > 0"> {{ t("→ 理智 −") }}{{ display(lastHit.sanityLost) }}</template></p>
        <p v-if="lastHit.continued" class="hit-detail">{{ t("溢出") }} {{ display(lastHit.overflow) }} {{ t("点伤害：") }}<template v-if="lastHit.soulLost > 0">{{ t("按 2.5× 扣灵魂") }} {{ display(lastHit.soulLost) }}{{ t("（挡") }} {{ display(lastHit.soulCovered) }} {{ t("血）") }}</template><template v-if="lastHit.soulLost > 0 && lastHit.sanityLost > 0">{{ t("，") }}</template><template v-if="lastHit.sanityLost > 0">{{ t("按 5.0× 扣理智") }} {{ display(lastHit.sanityLost) }}{{ t("（挡") }} {{ display(lastHit.sanityCovered) }} {{ t("血）") }}</template><template v-if="lastHit.soulLost <= 0 && lastHit.sanityLost <= 0">{{ t("灵魂与理智均无法抵消") }}</template>{{ isEnglish ? '.' : '。' }}</p>
        <p v-else-if="lastHit.damage <= 0" class="hit-detail">{{ t("实际伤害为 0，三项资源均未扣减。") }}</p>
        <p v-else class="hit-detail">{{ t("本次伤害未致命，只扣生命值。") }}</p>
        <p v-if="lastHit.uncoveredOverflow > 0" class="hit-detail">{{ lastHit.soulLocked && lastHit.sanityLocked ? t("灵魂与理智均无法扣除，未抵消的") : lastHit.sanityLocked ? t("灵魂耗尽且理智无法扣除，未抵消的") : lastHit.soulLocked ? t("灵魂无法扣除且理智耗尽，未抵消的") : t("灵魂与理智已耗尽，未抵消的") }} {{ display(lastHit.uncoveredOverflow) }} {{ t("点溢出伤害穿透 1 血保护直接扣血。") }} {{ lastHit.dead ? t('重置或调整生命值后可继续体验。') : `${t('剩余生命')} ${display(resources.health)}${t('，仍然存活。')}` }}</p>
      </template>
      <p v-else-if="isDead" class="empty-result">{{ t("生命值为 0。重置或调整生命值后可继续体验。") }}</p>
      <p v-else class="empty-result">{{ t("调整上方资源，或点击生物承受一次攻击。致命伤害会先保住 1 血，超出的伤害先按 2.5× 扣灵魂、再按 5.0× 扣理智抵消。") }}</p>
    </div>
    <p class="sim-note">{{ t("伤害按「护甲减伤 → 受击前怨灵承伤倍率」计算；致命一击超出 1 血的伤害依次扣除灵魂（每 2.5 点挡 1 伤，150 满灵魂挡 60 伤）与理智（每 5.0 点挡 1 伤，200 满理智挡 40 伤）。若资源耗尽或无法扣除，剩余伤害会直接扣除生命值，归零即阵亡。熊獾对玩家基础伤害为 87.5；此处减伤率按固定值演示普通伤害，不模拟护甲耐久、位面伤害或持续理智流失。") }}</p>
  </section>
</template>

<style scoped>
.soul-simulator {
  margin: 24px 0;
  padding: 22px 24px 18px;
  border: 1px solid var(--ink-line);
  border-radius: 12px;
  background: var(--ink-surface);
  color: var(--ink-text);
  font-variant-numeric: tabular-nums;
}
.soul-simulator p { margin: 0; }
.sim-header { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.soul-simulator .sim-eyebrow { margin-bottom: 4px; color: var(--ink-muted); font-size: 12px; line-height: 1.5; }
.soul-simulator .sim-title { color: var(--ink-text); font-size: 18px; font-weight: 650; line-height: 1.5; }
.reset-button { padding: 6px 12px; border: 1px solid var(--ink-line); border-radius: 6px; color: var(--ink-secondary); font-size: 13px; cursor: pointer; }
.reset-button:hover { border-color: var(--ink-link); color: var(--ink-link); }
.sim-resources { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: 8px 0 24px; }
.stat-control { display: flex; flex-direction: column; align-items: center; min-width: 0; }
.badge { position: relative; width: 148px; max-width: 100%; aspect-ratio: 1; }
.soul-simulator .badge-layer { position: absolute; inset: 0; display: block; width: 100%; height: 100%; margin: 0; }
.badge-liquid { transition: clip-path 350ms ease-out; }
.badge-loss { position: absolute; top: 20%; left: 0; right: 0; z-index: 1; color: #fff; font-size: 19px; font-weight: 750; line-height: 1.2; text-align: center; text-shadow: 0 1px 3px #000, 1px 0 2px #000, -1px 0 2px #000; pointer-events: none; animation: loss-float 1.3s ease-out forwards; }
@keyframes loss-float { 0% { opacity: 1; transform: translateY(8px); } 65% { opacity: 1; } 100% { opacity: 0; transform: translateY(-22px); } }
.stat-label { margin-top: -8px; color: var(--ink-secondary); font-size: 13px; font-weight: 600; }
.stat-amount { display: flex; align-items: baseline; justify-content: center; gap: 4px; margin: 6px 0 12px; }
.stat-amount input { width: 84px; min-width: 0; padding: 4px 5px; border: 1px solid var(--ink-line); border-radius: 5px; background: var(--ink-paper); color: var(--ink-text); font-family: inherit; font-size: 18px; font-weight: 650; text-align: center; appearance: textfield; -moz-appearance: textfield; }
.stat-amount input::-webkit-inner-spin-button, .stat-amount input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.stat-amount span { color: var(--ink-muted); font-size: 12px; white-space: nowrap; }
.stat-slider { width: 100%; max-width: 168px; height: 24px; accent-color: var(--stat-colour); cursor: pointer; }
.sim-conditions { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px 20px; padding-top: 14px; border-top: 1px solid var(--ink-line); font-size: 13px; }
.condition-switch, .skill-option { display: flex; align-items: center; gap: 8px; color: var(--ink-secondary); }
.condition-switch { cursor: pointer; }
.condition-switch input { width: 16px; height: 16px; accent-color: var(--ink-link); cursor: pointer; }
.skill-option select { padding: 5px 8px; border: 1px solid var(--ink-line); border-radius: 5px; background: var(--ink-paper); color: var(--ink-text); font: inherit; cursor: pointer; }
.skill-option select:disabled { opacity: .5; cursor: default; }
.reduction-control, .custom-attack { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; color: var(--ink-secondary); font-size: 13px; }
.reduction-control { margin-top: 14px; }
.reduction-control > input[type="range"] { flex: 1 1 100px; min-width: 80px; max-width: 180px; accent-color: var(--ink-link); cursor: pointer; }
.reduction-control small { color: var(--ink-muted); font-size: 11px; }
.option-amount { display: flex; align-items: center; gap: 5px; }
.option-amount input { width: 78px; padding: 5px 6px; border: 1px solid var(--ink-line); border-radius: 5px; background: var(--ink-paper); color: var(--ink-text); font: inherit; text-align: center; }
.custom-attack { margin-top: 12px; }
.custom-attack .option-amount input { width: 96px; }
.custom-hit-button { flex: 1 1 180px; margin-left: auto; }
.attacks-header { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 4px 14px; margin: 14px 0 8px; }
.soul-simulator .multiplier-readout { margin: 0; color: var(--ink-secondary); font-size: 12.5px; line-height: 1.6; }
.multiplier-readout strong { color: var(--ink-link); font-weight: 650; }
.soul-simulator .sim-action-prompt { display: inline-flex; align-items: center; gap: 5px; margin: 0; color: var(--ink-lunar); font-size: 12.5px; font-weight: 700; line-height: 1.5; }
.prompt-icon { flex-shrink: 0; }
.sim-attacks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.attack-button { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 5px 8px; min-height: 44px; padding: 12px 14px; border: 1.5px solid color-mix(in srgb, var(--ink-lunar) 30%, var(--ink-line)); border-radius: 8px; background: var(--ink-paper); text-align: left; cursor: pointer; box-shadow: 0 2px 0 color-mix(in srgb, var(--ink-text) 10%, transparent); transition: border-color 140ms ease, background-color 140ms ease, transform 140ms ease, box-shadow 140ms ease; }
.attack-button:hover:enabled { border-color: var(--ink-lunar); background: color-mix(in srgb, var(--ink-lunar-soft) 52%, var(--ink-paper)); transform: translateY(-1px); box-shadow: 0 4px 10px -4px color-mix(in srgb, var(--ink-lunar) 35%, transparent), 0 2px 0 color-mix(in srgb, var(--ink-lunar) 42%, transparent); }
.attack-button:focus-visible { outline: var(--ink-focus-width) solid var(--ink-focus-ring); outline-offset: 2px; }
.attack-button:active:enabled { transform: translateY(1px); box-shadow: none; }
.attack-button:disabled { opacity: .45; cursor: default; box-shadow: none; }
.attacker-name { color: var(--ink-text); font-size: 14px; font-weight: 700; white-space: nowrap; }
.soul-simulator:lang(en) .attacker-name { white-space: normal; }
.attacker-damage { color: var(--ink-secondary); font-size: 16px; font-weight: 650; white-space: nowrap; }
.attacker-damage small { font-size: 11px; font-weight: 400; }
.attack-base { grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; gap: 6px; color: var(--ink-muted); font-size: 11.5px; line-height: 1.4; }
.attack-cue { flex-shrink: 0; color: var(--ink-lunar); opacity: 0.78; transition: transform 140ms ease, opacity 140ms ease; }
.attack-button:hover:enabled .attack-cue { transform: translateX(2px); opacity: 1; }
.sim-result { margin-top: 14px; padding: 14px 16px; border-radius: 7px; background: var(--ink-soft); font-size: 13px; line-height: 1.8; overflow-wrap: anywhere; }
.result-heading { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 4px 12px; margin-bottom: 6px; color: var(--ink-secondary); font-size: 12px; }
.result-heading strong { color: var(--ink-link); font-weight: 600; }
.result-dead .result-heading strong { color: var(--ink-danger); }
.hit-summary { color: var(--ink-text); font-weight: 600; }
.soul-simulator .hit-detail { margin-top: 4px; color: var(--ink-secondary); font-size: 12px; }
.empty-result { color: var(--ink-secondary); }
.soul-simulator .sim-note { margin-top: 12px; color: var(--ink-secondary); font-size: 12.5px; line-height: 1.55; }
@container continuation-demo (max-width: 640px) {
  .soul-simulator { padding: 14px 12px 12px; }
  .sim-resources { gap: 12px; margin: 4px 0 14px; }
  .badge { width: 100px; }
  .stat-label { margin-top: 0; }
  .stat-amount { margin-bottom: 6px; }
  .stat-amount input { width: 64px; font-size: 16px; }
  .attack-button { display: flex; flex-direction: column; gap: 4px; padding: 10px 6px; text-align: center; }
  .attack-base { justify-content: center; }
  .custom-attack { display: grid; grid-template-columns: 112px minmax(0, 1fr); gap: 6px 10px; }
  .custom-attack > label { grid-column: 1 / -1; }
  .custom-attack .option-amount input { width: 84px; }
  .custom-hit-button { display: flex; flex-direction: row; justify-content: space-between; min-width: 0; margin-left: 0; padding: 8px 10px; }
}
@container continuation-demo (max-width: 380px) {
  .soul-simulator { padding: 14px 10px 12px; }
  .sim-title { font-size: 16px !important; }
  .sim-resources { gap: 8px; margin-top: 16px; }
  .stat-label { margin-top: 0; }
  .stat-amount { flex-direction: column; align-items: center; gap: 1px; }
  .stat-amount input { width: 70px; font-size: 16px; }
  .sim-attacks { gap: 6px; }
  .attacker-name { font-size: 12px; }
  .attacker-damage { font-size: 14px; }
  .attacker-damage small { display: block; font-size: 10px; }
  .custom-hit-button { flex-direction: column; }
  .sim-result { padding: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .badge-liquid { transition: none; }
  .badge-loss { animation: none; opacity: 1; }
  .attack-button, .attack-cue { transition: none; }
  .attack-button:hover:enabled, .attack-button:active:enabled, .attack-button:hover:enabled .attack-cue { transform: none; }
}
</style>
