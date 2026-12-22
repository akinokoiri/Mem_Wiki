<script setup>
import { computed, ref, watch } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
import LiveStatus from './LiveStatus.vue'
import ToggleButtonGroup from './ToggleButtonGroup.vue'

const { t } = useWikiLocale()

// Formula-transparent growth calculator for Guidance Beacon (mem_crafted_equipment_progress).
// Verified against mods/mem_plus/scripts/util/mem_yue_tactics_rules.lua & mem_yue_supply.lua:
// EffectiveCount = count * TACTICS_GROWTH_MULT;
// CDR = min(80, eff) * 0.005 (1~80 -> 0~40%); CostRed = 0 (tiered fixed discounts by empowerment);
// LaserDmgBonus = max(0, eff - 80) * 0.00125 (+1% per 8 eff pts, Orbital & Lunar Laser direct damage only).
const props = defineProps({
  modelValue: { type: Number, default: 80 },
  channeling: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'update:channeling', 'stats-change'])

const count = ref(props.modelValue)
const isChanneling = ref(props.channeling)
const growthMult = ref(1)
const cdScale = ref(1)

const growthMultSteps = [0, 0.5, 0.75, 1, 1.5, 2, 3]
const cdScaleSteps = [0.25, 0.5, 0.75, 1, 1.5, 2]

watch(() => props.modelValue, v => { count.value = v })
watch(() => props.channeling, v => { isChanneling.value = v })

const fmtNum = (value, digits = 2) => Number(value.toFixed(digits)).toString()

const stats = computed(() => {
  const c = Math.max(0, Math.round(Number(count.value) || 0))
  const mult = Math.max(0, Number(growthMult.value) || 0)
  const scale = Math.max(0.001, Number(cdScale.value) || 1)
  const effectiveCount = c * mult
  const cdr = Math.min(80, effectiveCount) * 0.005
  const damageBonus = Math.max(0, effectiveCount - 80) * 0.00125
  const damageMult = 1 + damageBonus

  const cdrPct = Math.round(cdr * 1000) / 10
  const damageBonusPct = Math.round(damageBonus * 10000) / 100
  const stage = effectiveCount > 80 ? 's3' : effectiveCount >= 80 ? 's2' : 's1'

  return {
    count: c,
    effectiveCount,
    growthMult: mult,
    cdMult: scale,
    stage,
    cdr,
    cdrPct,
    costRed: 0,
    costRedPct: 0,
    damageBonus,
    damageBonusPct,
    damageMult,
    signalRadius: isChanneling.value ? 28 : 14,
  }
})

watch([count, isChanneling, growthMult, cdScale], () => {
  emit('update:modelValue', count.value)
  emit('update:channeling', isChanneling.value)
  emit('stats-change', { ...stats.value, channeling: isChanneling.value })
}, { immediate: true })

const formatReduction = (pct) => (pct <= 0 ? '0%' : `−${pct}%`)
const formatBonus = (pct) => (pct <= 0 ? '0%' : `+${fmtNum(pct, 2)}%`)

const stagePillText = computed(() => {
  if (stats.value.stage === 's1') return t('累积冷却缩减（上限 40%）')
  if (stats.value.stage === 's2') return t('冷却缩减已满 · 超过 80 点起提高天基／月能激光直接伤害')
  return t('天基／月能激光直接伤害加成（每 8 点 +1%）')
})

const presets = computed(() => [
  { label: growthMult.value === 1 ? '40 种（冷却 −20%）' : '40 种', value: 40 },
  { label: growthMult.value === 1 ? '80 种（冷却缩减封顶）' : '80 种', value: 80 },
  { label: growthMult.value === 1 ? '120 种（激光伤害 +5%）' : '120 种', value: 120 },
  { label: growthMult.value === 1 ? '160 种（激光伤害 +10%）' : '160 种', value: 160 },
  { label: growthMult.value === 1 ? '200 种（激光伤害 +15%）' : '200 种', value: 200 },
])

const presetItems = computed(() => presets.value.map(p => ({
  key: p.value,
  value: p.value,
  label: t(p.label),
})))

// Tiered fixed soul costs from Rules.Cost(command, mode):
// Base 15 / 15 / 30 / 30 / 60; Normal -20%, Enlightened -10%, Revelation -10% for α/β and 0% for others.
const sampleCds = computed(() => [
  { name: '中天', base: 70, costs: '12 / 13.5 / 13.5' },
  { name: '月晕', base: 105, costs: '12 / 13.5 / 13.5' },
  { name: '星援 / 天赐', base: 480, costs: '24 / 27 / 30' },
  { name: '镇星', base: 960, costs: '48 / 54 / 60' },
].map(item => ({
  ...item,
  effCd: Math.round((item.base * stats.value.cdMult * (1 - stats.value.cdr) / (isChanneling.value ? 2 : 1)) * 10) / 10,
})))

const supplyPools = [
  {
    key: 'normal',
    tier: '无启迪池',
    meta: '36 件 · 240 秒',
    desc: '后缀「-概念」，含工具 11 / 武器 5 / 身体 7 / 头部 13，全部无限耐久，无额外攻防词条。',
  },
  {
    key: 'enlightened',
    tier: '启迪池',
    meta: '5 件 · 240 秒',
    desc: '后缀「-启迪」，辉煌铁匠铺亮茄系列 5 件，无限耐久，武器与工具 +5 位面伤害、防具 +5 位面防御。',
  },
  {
    key: 'revelation',
    tier: '天启池',
    meta: '2 件 · 480 秒',
    desc: 'W.A.R.B.I.S.盔甲-加速 与 亮茄盔甲-侵袭 各 50%，无限耐久。',
  },
]
</script>

<template>
  <section class="beacon-calc" aria-labelledby="beacon-calc-heading">
    <header class="bc-head">
      <p id="beacon-calc-heading" class="bc-title">{{ t('装备制作两段成长与分档灵魂消耗试算') }}</p>
      <p class="bc-desc">
        {{ t('按累计亲手制作过的不重复可穿戴装备种类数（限手/头/身/背/颈，不含临时装备，跨洗点持久保存）与成长/再充能倍率实时计算。') }}
      </p>
    </header>

    <div class="bc-toolbar">
      <div class="bc-toolbar-group">
        <label class="bc-check">
          <input v-model="isChanneling" type="checkbox" />
          <span class="bc-switch" aria-hidden="true"></span>
          <span class="bc-check-label">{{ t('站定引导态（充能速度 ×2，耗时减半）') }}</span>
        </label>
      </div>

      <div class="bc-toolbar-group">
        <label class="bc-field">
          <span class="bc-field-label">{{ t('随从战术：成长速率') }}</span>
          <select v-model.number="growthMult" class="bc-select" :aria-label="t('随从战术：成长速率')">
            <option v-for="step in growthMultSteps" :key="step" :value="step">×{{ step }}</option>
          </select>
        </label>
        <label class="bc-field">
          <span class="bc-field-label">{{ t('友善的芒伊月：再充能') }}</span>
          <select v-model.number="cdScale" class="bc-select" :aria-label="t('友善的芒伊月：再充能')">
            <option v-for="step in cdScaleSteps" :key="step" :value="step">×{{ step }}</option>
          </select>
        </label>
      </div>
    </div>

    <div class="bc-sliders">
      <div class="bc-slider-box">
        <div class="bc-slider-top">
          <label for="bc-craft-slider" class="bc-slider-label">
            <span>{{ t('累计制作种类') }}</span>
            <strong :class="`is-${stats.stage}`">{{ count }}</strong>
            <small v-if="stats.growthMult !== 1" class="bc-formula-inline">({{ t('等效') }} {{ fmtNum(stats.effectiveCount) }} {{ t('点') }})</small>
          </label>
          <LiveStatus
            tag="span"
            class="bc-stage-pill"
            :class="`is-${stats.stage}`"
            :message="stagePillText"
            :debounce="250"
          />
        </div>

        <div class="bc-track-wrap">
          <div class="bc-range-stage" :style="{ '--bc-ratio': count / 240 }">
            <div class="bc-track-segments" style="grid-template-columns: 1fr 2fr;" aria-hidden="true">
              <span class="bc-seg-1"></span>
              <span class="bc-seg-3"></span>
            </div>
            <span class="bc-track-fill" :class="`is-${stats.stage}`" aria-hidden="true"></span>
            <input
              id="bc-craft-slider"
              v-model.number="count"
              type="range"
              min="0"
              max="240"
              step="1"
              class="bc-range"
              :class="`is-${stats.stage}`"
            />
          </div>
          <div class="bc-ticks is-positioned" aria-hidden="true">
            <span style="--tick: 0">0</span>
            <span style="--tick: 0.1667">40</span>
            <span style="--tick: 0.3333">80</span>
            <span style="--tick: 0.5">120</span>
            <span style="--tick: 0.6667">160</span>
            <span style="--tick: 1">240</span>
          </div>
        </div>

        <ToggleButtonGroup
          v-model="count"
          class="bc-presets"
          :items="presetItems"
          :label="t('常用制作数预设')"
          button-class="bc-preset"
        />
      </div>
    </div>

    <dl class="bc-metrics">
      <div :class="{ 'is-active': stats.cdrPct > 0 }">
        <dt>{{ t('冷却缩减') }}</dt>
        <dd>{{ formatReduction(stats.cdrPct) }}</dd>
        <dd class="metric-note">{{ t('1～80 等效点每点 −0.5%，上限 −40%') }}</dd>
      </div>
      <div :class="{ 'is-active': stats.stage === 's3', 'is-overflow': stats.stage === 's3' }">
        <dt>{{ t('天基／月能激光直接伤害加成') }}</dt>
        <dd>{{ formatBonus(stats.damageBonusPct) }}</dd>
        <dd class="metric-note">{{ t('超过 80 等效点每 8 点 +1%（仅天基与月能激光），无上限') }}</dd>
      </div>
      <div :class="{ 'is-active': isChanneling, 'is-planar': isChanneling }">
        <dt>{{ t('统一信号半径') }}</dt>
        <dd>{{ isChanneling ? t('28 码') : t('14 码') }}</dd>
        <dd class="metric-note">{{ isChanneling ? t('站定引导态：充能速度 ×2，覆盖指令施放、启蒙区域、护主反击与被动回复') : t('移动支援态：充能速度 ×1，覆盖指令施放、护主反击与被动回复') }}</dd>
      </div>
    </dl>

    <div class="bc-panels">
      <div class="bc-panel">
        <h4 id="bc-cd-heading">{{ t('单层充能耗时与分档灵魂消耗') }}</h4>
        <div class="bc-cd-list is-num-cols" role="table" aria-labelledby="bc-cd-heading">
          <div class="bc-cd-head" role="row">
            <span role="columnheader">{{ t('战术') }}</span>
            <span role="columnheader">{{ t('单层充能耗时') }}</span>
            <span role="columnheader">{{ t('无启迪 / 启迪 / 天启') }}</span>
          </div>
          <div v-for="row in sampleCds" :key="row.name" role="row">
            <span class="bc-row-name" role="rowheader">{{ t(row.name) }}</span>
            <span class="bc-row-val" role="cell"><strong>{{ row.effCd }}s</strong> <small>/ {{ row.base }}s</small></span>
            <span class="bc-row-val" role="cell"><strong>{{ row.costs }}</strong></span>
          </div>
        </div>
        <p class="bc-panel-note">{{ t('灵魂消耗与制作成长无关，仅按施放时的强化档位固定结算（中天、月晕为 12 / 13.5 / 13.5 点；星援、天赐为 24 / 27 / 30 点；镇星为 48 / 54 / 60 点）。') }}</p>
      </div>

      <div class="bc-panel">
        <h4>{{ t('天赐三档固定装备池') }}</h4>
        <ul class="bc-pool-list">
          <li v-for="pool in supplyPools" :key="pool.key" class="bc-pool-item" :class="`is-${pool.key}`">
            <div class="bc-pool-head">
              <strong>{{ t(pool.tier) }}</strong>
              <span class="bc-pool-meta">{{ t(pool.meta) }}</span>
            </div>
            <p>{{ t(pool.desc) }}</p>
          </li>
        </ul>
      </div>
    </div>

    <details class="bc-formula">
      <summary>{{ t('完整公式与作用范围') }}</summary>
      <div class="bc-formula-body">
        <p><strong>{{ t('两段成长与成长速率：') }}</strong>{{ t('按「制作种数 × 成长速率」计算等效点数（成长速率设 0 时关闭成长加成且保留已记录种数）：1～80 点每点提供 −0.5% 战术冷却缩减（上限 −40%）；超过 80 点后每 8 点增加 +1% 天基激光与月能激光直接伤害（无上限，仅作用于中天点射与扫射、月晕月能激光及天启镇星追踪螺旋，不影响灼烧、耀斑援军或镇星大虚影）。') }}</p>
        <p><strong>{{ t('单层充能耗时与分档灵魂消耗：') }}</strong>{{ t('单层充能耗时 = 基础冷却 ×「友善的芒伊月：再充能」配置倍率 × (1 − 冷却缩减) ÷ 当前充能速度（站定引导态为 2×，移动支援或蒙召收起期间为 1×）。五项战术的灵魂消耗仅按施放时的有效强化档位固定结算（中天、月晕为 12 / 13.5 / 13.5 点；星援、天赐为 24 / 27 / 30 点；镇星为 48 / 54 / 60 点），与制作成长无关。') }}</p>
        <p><strong>{{ t('天赐固定装备池与被动回复：') }}</strong>{{ t('天赐按施放档位在固定名单内等概率抽取（无启迪 36 件、启迪 5 件、天启 2 件），三档临时装备均为无限耐久、不耗燃料且不腐烂，品质与制作种数无关。引导信标周期被动回复仅作用于主人，每次等概率恢复 1～20 点生命值或 1～40 点灵魂值，间隔随距离在当前信号半径（14 / 28 码）内于 60～180 秒间线性变化。') }}</p>
      </div>
    </details>
  </section>
</template>

<style scoped>
.ink-archive .vp-doc .bc-panel-note {
  margin: 10px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ink-muted);
}

.ink-archive .vp-doc .bc-pool-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bc-pool-item {
  padding: 8px 10px;
  border: 1px solid var(--ink-line);
  border-left: 3px solid var(--ink-lunar);
  border-radius: 5px;
  background: var(--ink-paper);
}

.bc-pool-item.is-enlightened {
  border-left-color: var(--ink-brass);
}

.bc-pool-item.is-revelation {
  border-left-color: var(--ink-masque);
}

.bc-pool-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 10px;
  margin-bottom: 3px;
}

.bc-pool-head strong {
  font-size: 13px;
  font-weight: 700;
  color: var(--ink-text);
}

.bc-pool-meta {
  font-size: 11.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--ink-secondary);
}

.ink-archive .vp-doc .bc-pool-item p {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ink-secondary);
}

@container wiki-content (max-width: 520px) {
  .bc-ticks.is-positioned > span {
    font-size: 0.72rem;
  }
}
</style>
