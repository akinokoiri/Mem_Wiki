<script setup>
import { computed, ref, watch } from 'vue'
import { useWikiLocale } from '../../data/locale.js'

const { t } = useWikiLocale()

// Formula-transparent growth calculator for Guiding Beacon (mem_crafted_equipment_progress).
// Supports 0–240 crafted equipment types with visible 80 / 160 stage ticks and zero "-0%" bug.
const props = defineProps({
  modelValue: { type: Number, default: 80 },
  channeling: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'update:channeling', 'stats-change'])

const count = ref(props.modelValue)
const isChanneling = ref(props.channeling)

watch(() => props.modelValue, v => { count.value = v })
watch(() => props.channeling, v => { isChanneling.value = v })

const stats = computed(() => {
  const c = Math.max(0, Math.round(Number(count.value) || 0))
  const cdr = Math.min(0.4, c * 0.005)
  const costRed = Math.max(0, Math.min(0.4, (c - 80) * 0.005))
  const damageMult = 1 + Math.max(0, (c - 160) * 0.005)
  const g = Math.min(1, c / 160)

  const cdrPct = Math.round(cdr * 1000) / 10
  const costRedPct = Math.round(costRed * 1000) / 10
  const stage = c > 160 ? 3 : c > 80 ? 2 : 1

  return {
    count: c,
    stage,
    cdr,
    cdrPct,
    costRed,
    costRedPct,
    damageMult: Math.round(damageMult * 1000) / 1000,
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

watch([count, isChanneling], () => {
  emit('update:modelValue', count.value)
  emit('update:channeling', isChanneling.value)
  emit('stats-change', { ...stats.value, channeling: isChanneling.value })
}, { immediate: true })

const formatReduction = (pct) => (pct <= 0 ? '0%' : `−${pct}%`)

const presets = [
  { label: '20 种', value: 20 },
  { label: '80 种（满减 CD）', value: 80 },
  { label: '160 种（满省魂）', value: 160 },
  { label: '200 种（增伤段）', value: 200 },
]

const sampleCds = computed(() => [
  { name: '中天', base: 70, cost: 20 },
  { name: '月晕', base: 105, cost: 25 },
  { name: '星援 / 天赐', base: 480, cost: 40 },
  { name: '镇星', base: 960, cost: 80 },
].map(item => ({
  ...item,
  effCd: Math.round((item.base * (1 - stats.value.cdr) / (isChanneling.value ? 2 : 1)) * 10) / 10,
  effCost: Math.max(1, Math.round((item.cost * (1 - stats.value.costRed)) * 10) / 10),
})))
</script>

<template>
  <section class="beacon-calc" aria-labelledby="beacon-calc-heading">
    <div class="bc-head">
      <div>
        <h3 id="beacon-calc-heading">{{ t('装备制作三段成长与天赐权重试算') }}</h3>
        <p class="bc-desc">
          {{ t('按累计亲手制作过的不重复可穿戴装备种类数计算（限手/头/身/背/颈，不含临时装备，跨洗点持久保存）。') }}
        </p>
      </div>
      <label class="bc-channel-toggle">
        <input v-model="isChanneling" type="checkbox" />
        <span>{{ t('站定引导态（充能 ×2）') }}</span>
      </label>
    </div>

    <div class="bc-slider-box">
      <div class="bc-slider-top">
        <label for="bc-craft-slider" class="bc-slider-label">
          {{ t('累计制作种类') }} <strong>{{ count }}</strong>
        </label>
        <span class="bc-stage-pill" :class="`is-s${stats.stage}`">
          {{ stats.stage === 1 ? t('1–80 种：冷却缩减段') : stats.stage === 2 ? t('81–160 种：耗魂减免段') : t('161+ 种：威力增幅段') }}
        </span>
      </div>

      <div class="bc-track-wrap">
        <div class="bc-track-segments" aria-hidden="true">
          <span class="bc-seg-1"></span>
          <span class="bc-seg-2"></span>
          <span class="bc-seg-3"></span>
        </div>
        <input
          id="bc-craft-slider"
          v-model.number="count"
          type="range"
          min="0"
          max="240"
          step="1"
          class="bc-range"
        />
        <div class="bc-ticks" aria-hidden="true">
          <span>0</span>
          <span>80</span>
          <span>160</span>
          <span>240</span>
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

    <dl class="bc-metrics">
      <div :class="{ 'is-active': stats.cdrPct > 0 }">
        <dt>{{ t('冷却缩减') }}</dt>
        <dd>{{ formatReduction(stats.cdrPct) }}</dd>
        <small>{{ t('1–80 种，每种 −0.5%，上限 −40%') }}</small>
      </div>
      <div :class="{ 'is-active': stats.costRedPct > 0 }">
        <dt>{{ t('耗魂减免') }}</dt>
        <dd>{{ formatReduction(stats.costRedPct) }}</dd>
        <small>{{ t('81–160 种，每种 −0.5%，上限 −40%') }}</small>
      </div>
      <div :class="{ 'is-active': stats.damageMult > 1 }">
        <dt>{{ t('威力增幅') }}</dt>
        <dd>{{ stats.damageMult.toFixed(2) }}×</dd>
        <small>{{ t('161 种起，每种 +0.5%，无上限') }}</small>
      </div>
    </dl>

    <div class="bc-panels">
      <div class="bc-panel">
        <h4>{{ t('单层有效充能与耗魂') }}</h4>
        <ul class="bc-cd-list">
          <li v-for="row in sampleCds" :key="row.name">
            <span>{{ t(row.name) }}</span>
            <span><strong>{{ row.effCd }}s</strong> <small>/ {{ row.base }}s</small></span>
            <span><strong>{{ row.effCost }}</strong> <small>/ {{ row.cost }}</small></span>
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
          <div class="bc-weight-title">{{ t('阶位 1 · 启迪（排除 T1）') }}</div>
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
        <p><strong>{{ t('单层充能耗时：') }}</strong>{{ t('基础冷却 × 再充能时间倍率 × (1 − 冷却缩减) ÷ 充能倍速（站定引导态为 2 倍，移动或蒙召后台为 1 倍）。') }}</p>
        <p><strong>{{ t('天赐品质权重：') }}</strong>{{ t('按累计制作种数在 0～160 种间线性过渡：常态 T1 70%→10%、T2 25%→35%、T3 5%→55%；启迪态排除 T1，T2 60%→20%、T3 40%→80%。') }}</p>
      </div>
    </details>
  </section>
</template>
