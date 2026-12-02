<script setup>
import { computed, ref, watch } from 'vue'
import { useWikiLocale } from '../../data/locale.js'

const { t } = useWikiLocale()

// Formula-transparent growth calculator for Guidance Beacon (mem_crafted_equipment_progress).
// Verified against mods/mem_plus/scripts/util/mem_yue_tactics_rules.lua & mem_yue_supply.lua:
// EffectiveCount = count * TACTICS_GROWTH_MULT; RechargeScale = YUE_PET_CD * (1 - cdr) / (channeling ? 2 : 1).
const props = defineProps({
  modelValue: { type: Number, default: 80 },
  channeling: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'update:channeling', 'stats-change'])

const count = ref(props.modelValue)
const isChanneling = ref(props.channeling)
const growthMult = ref(1)
const cdScale = ref(1)

const growthMultSteps = [0.5, 0.75, 1, 1.5, 2, 3]
const cdScaleSteps = [0.25, 0.5, 0.75, 1, 1.5, 2]

watch(() => props.modelValue, v => { count.value = v })
watch(() => props.channeling, v => { isChanneling.value = v })

const fmtNum = (value, digits = 2) => Number(value.toFixed(digits)).toString()

const stats = computed(() => {
  const c = Math.max(0, Math.round(Number(count.value) || 0))
  const mult = Math.max(0, Number(growthMult.value) || 0)
  const scale = Math.max(0.001, Number(cdScale.value) || 1)
  const effectiveCount = c * mult
  const amount = effectiveCount * 0.005
  const cdr = Math.min(0.4, amount)
  const costRed = Math.max(0, Math.min(0.4, amount - 0.4))
  const damageMult = 1 + Math.max(0, amount - 0.8)
  const g = Math.min(1, effectiveCount / 160)

  const cdrPct = Math.round(cdr * 1000) / 10
  const costRedPct = Math.round(costRed * 1000) / 10
  const stage = effectiveCount > 160 ? 3 : effectiveCount > 80 ? 2 : 1

  return {
    count: c,
    effectiveCount,
    growthMult: mult,
    cdMult: scale,
    stage,
    cdr,
    cdrPct,
    costRed,
    costRedPct,
    damageMult,
    g: Math.round(g * 1000) / 1000,
    normalWeights: {
      t1: Math.round((70 - 60 * g) * 10) / 10,
      t2: Math.round((25 + 10 * g) * 10) / 10,
      t3: Math.round((5 + 50 * g) * 10) / 10,
    },
    enlightenedWeights: {
      t2: Math.round((60 - 40 * g) * 10) / 10,
      t3: Math.round((40 + 40 * g) * 10) / 10,
    },
  }
})

watch([count, isChanneling, growthMult, cdScale], () => {
  emit('update:modelValue', count.value)
  emit('update:channeling', isChanneling.value)
  emit('stats-change', { ...stats.value, channeling: isChanneling.value })
}, { immediate: true })

const formatReduction = (pct) => (pct <= 0 ? '0%' : `−${pct}%`)

const presets = computed(() => [
  { label: '20 种', value: 20 },
  { label: growthMult.value === 1 ? '80 种（满减 CD）' : '80 种', value: 80 },
  { label: growthMult.value === 1 ? '160 种（满省魂）' : '160 种', value: 160 },
  { label: growthMult.value === 1 ? '200 种（增伤段）' : '200 种', value: 200 },
])

const sampleCds = computed(() => [
  { name: '中天', base: 70, cost: 20 },
  { name: '月晕', base: 105, cost: 25 },
  { name: '星援 / 天赐', base: 480, cost: 40 },
  { name: '镇星', base: 960, cost: 80 },
].map(item => ({
  ...item,
  effCd: Math.round((item.base * stats.value.cdMult * (1 - stats.value.cdr) / (isChanneling.value ? 2 : 1)) * 10) / 10,
  effCost: Math.max(1, Math.round((item.cost * (1 - stats.value.costRed)) * 10) / 10),
})))
</script>

<template>
  <section class="beacon-calc" aria-labelledby="beacon-calc-heading">
    <header class="bc-head">
      <p id="beacon-calc-heading" class="bc-title">{{ t('装备制作三段成长与天赐权重试算') }}</p>
      <p class="bc-desc">
        {{ t('按累计亲手制作过的不重复可穿戴装备种类数（限手/头/身/背/颈，不含临时装备，跨洗点持久保存）与成长/再充能倍率实时计算。') }}
      </p>
    </header>

    <div class="bc-toolbar">
      <div class="bc-toolbar-group">
        <label class="bc-check">
          <input v-model="isChanneling" type="checkbox" />
          <span class="bc-switch" aria-hidden="true"></span>
          <span class="bc-check-label">{{ t('站定引导态（充能 ×2）') }}</span>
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
            <strong :class="`is-s${stats.stage}`">{{ count }}</strong>
            <small v-if="stats.growthMult !== 1" class="bc-formula-inline">({{ t('等效') }} {{ fmtNum(stats.effectiveCount) }} {{ t('种') }})</small>
          </label>
          <span class="bc-stage-pill" :class="`is-s${stats.stage}`">
            {{ stats.stage === 1 ? t('累积冷却缩减（上限 40%）') : stats.stage === 2 ? t('溢出转化为耗魂减免（上限 40%）') : t('继续溢出转化为伤害与援军加成') }}
          </span>
        </div>

        <div class="bc-track-wrap">
          <div class="bc-range-stage" :style="{ '--bc-ratio': count / 240 }">
            <div class="bc-track-segments" aria-hidden="true">
              <span class="bc-seg-1"></span>
              <span class="bc-seg-2"></span>
              <span class="bc-seg-3"></span>
            </div>
            <span class="bc-track-fill" :class="`is-s${stats.stage}`" aria-hidden="true"></span>
            <input
              id="bc-craft-slider"
              v-model.number="count"
              type="range"
              min="0"
              max="240"
              step="1"
              class="bc-range"
              :class="`is-s${stats.stage}`"
            />
          </div>
          <div class="bc-ticks is-positioned" aria-hidden="true">
            <span style="--tick: 0">0</span>
            <span style="--tick: 0.3333">80</span>
            <span style="--tick: 0.6667">160</span>
            <span style="--tick: 1">240</span>
          </div>
        </div>

        <div class="bc-presets" role="group" :aria-label="t('常用制作数预设')">
          <button
            v-for="p in presets"
            :key="p.value"
            type="button"
            class="bc-preset"
            :class="{ 'is-active': count === p.value }"
            @click="count = p.value"
          >
            {{ t(p.label) }}
          </button>
        </div>
      </div>
    </div>

    <dl class="bc-metrics">
      <div :class="{ 'is-active': stats.stage === 1 }">
        <dt>{{ t('冷却缩减') }}</dt>
        <dd>{{ formatReduction(stats.cdrPct) }}</dd>
        <small>{{ t('每制作 1 种 −0.5%（×成长速率），上限 −40%') }}</small>
      </div>
      <div :class="{ 'is-active': stats.stage === 2, 'is-planar': stats.stage === 2 }">
        <dt>{{ t('耗魂减免') }}</dt>
        <dd>{{ formatReduction(stats.costRedPct) }}</dd>
        <small>{{ t('溢出的冷却缩减等额转化，上限 −40%') }}</small>
      </div>
      <div :class="{ 'is-active': stats.stage === 3, 'is-overflow': stats.stage === 3 }">
        <dt>{{ t('伤害与援军加成') }}</dt>
        <dd>{{ stats.damageMult.toFixed(2) }}×</dd>
        <small>{{ t('继续溢出的部分等额转化，无上限') }}</small>
      </div>
    </dl>

    <div class="bc-panels">
      <div class="bc-panel">
        <h4>{{ t('单层有效充能与耗魂') }}</h4>
        <ul class="bc-cd-list is-num-cols">
          <li class="bc-cd-head" aria-hidden="true">
            <span>{{ t('战术') }}</span>
            <span>{{ t('单层充能') }}</span>
            <span>{{ t('灵魂消耗') }}</span>
          </li>
          <li v-for="row in sampleCds" :key="row.name">
            <span class="bc-row-name">{{ t(row.name) }}</span>
            <span class="bc-row-val"><strong>{{ row.effCd }}s</strong> <small>/ {{ row.base }}s</small></span>
            <span class="bc-row-val"><strong>{{ row.effCost }}</strong> <small>/ {{ row.cost }}</small></span>
          </li>
        </ul>
      </div>

      <div class="bc-panel">
        <h4>{{ t('天赐空投品质权重') }}</h4>
        <div class="bc-weight-block">
          <div class="bc-weight-title">{{ t('常态（72 种原版装备池）') }}</div>
          <div class="bc-weight-bar" role="img" :aria-label="`T1 ${stats.normalWeights.t1}%, T2 ${stats.normalWeights.t2}%, T3 ${stats.normalWeights.t3}%`">
            <span class="bwb-t1" :style="{ width: `${stats.normalWeights.t1}%` }">{{ stats.normalWeights.t1 >= 18 ? `${stats.normalWeights.t1}%` : '' }}</span>
            <span class="bwb-t2" :style="{ width: `${stats.normalWeights.t2}%` }">{{ stats.normalWeights.t2 >= 18 ? `${stats.normalWeights.t2}%` : '' }}</span>
            <span class="bwb-t3" :style="{ width: `${stats.normalWeights.t3}%` }">{{ stats.normalWeights.t3 >= 18 ? `${stats.normalWeights.t3}%` : '' }}</span>
          </div>
          <div class="bc-weight-legend">
            <span><i class="bwb-t1"></i>T1 {{ stats.normalWeights.t1 }}%</span>
            <span><i class="bwb-t2"></i>T2 {{ stats.normalWeights.t2 }}%</span>
            <span><i class="bwb-t3"></i>T3 {{ stats.normalWeights.t3 }}%</span>
          </div>
        </div>

        <div class="bc-weight-block">
          <div class="bc-weight-title">{{ t('天赐-启迪（排除 T1）') }}</div>
          <div class="bc-weight-bar" role="img" :aria-label="`T2 ${stats.enlightenedWeights.t2}%, T3 ${stats.enlightenedWeights.t3}%`">
            <span class="bwb-t2" :style="{ width: `${stats.enlightenedWeights.t2}%` }">{{ stats.enlightenedWeights.t2 >= 18 ? `${stats.enlightenedWeights.t2}%` : '' }}</span>
            <span class="bwb-t3" :style="{ width: `${stats.enlightenedWeights.t3}%` }">{{ stats.enlightenedWeights.t3 >= 18 ? `${stats.enlightenedWeights.t3}%` : '' }}</span>
          </div>
          <div class="bc-weight-legend">
            <span><i class="bwb-t2"></i>T2 {{ stats.enlightenedWeights.t2 }}%</span>
            <span><i class="bwb-t3"></i>T3 {{ stats.enlightenedWeights.t3 }}%</span>
          </div>
        </div>
      </div>
    </div>

    <details class="bc-formula">
      <summary>{{ t('完整公式与作用范围') }}</summary>
      <div class="bc-formula-body">
        <p><strong>{{ t('溢出转化与成长速率：') }}</strong>{{ t('每制作 1 种装备提供 0.5% × 成长速率的成长进度：先累积冷却缩减（上限 40%），溢出部分等额转为灵魂消耗减免（上限 40%），继续溢出部分等额转为伤害与耀斑援军加成（无上限）；常态、启迪、天启三阶战术共用同一加成。') }}</p>
        <p><strong>{{ t('单层充能耗时：') }}</strong>{{ t('基础冷却 × 友善的芒伊月再充能倍率 × (1 − 冷却缩减) ÷ 充能倍速（站定引导态为 2 倍，移动或蒙召后台为 1 倍）。') }}</p>
        <p><strong>{{ t('天赐品质权重：') }}</strong>{{ t('随累计制作种数在 0～160 种（按成长速率折算）间线性过渡：常态 T1 70%→10%、T2 25%→35%、T3 5%→55%；天赐-启迪排除 T1，T2 60%→20%、T3 40%→80%；天赐-天启不按权重抽取，以各 50% 概率投送两件专属护甲之一。') }}</p>
      </div>
    </details>
  </section>
</template>
