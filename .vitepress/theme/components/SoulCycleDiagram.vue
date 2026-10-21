<script setup>
// Mangem's health/soul loop, from the mod source:
// - overflow healing enters the pool at the 休养死息 rate
//   (modules/mem_soul_link_sys.lua, util/mem_life_soul_rules.lua: 30/50/70%)
// - the pool releases 0.1 + 3% of its contents per second, repairing 灵魂裂痕
//   first; while blocked (灵魂震荡 etc.) it drains without converting
//   (components/mem_soul.lua OnUpdate)
// - out of combat, regen drains 2 soul/s and heals 2 × rate, 10 s after damage
// - on death, remaining health converts at the same rate
// The pool curve solves dP/dt = -(0.1 + 0.03P).
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
const { t, isEnglish } = useWikiLocale()

const levels = [
  { key: 0, label: '未学习', rate: 0.3 },
  { key: 1, label: '休养死息一级', rate: 0.5 },
  { key: 2, label: '休养死息二级', rate: 0.7 },
]
const level = ref(0)
const rate = computed(() => levels[level.value].rate)
const pct = computed(() => `${Math.round(rate.value * 100)}%`)
const heal = computed(() => +(2 * rate.value).toFixed(1))
const craft = computed(() => +(20 * rate.value * 0.9).toFixed(1))

const pools = [
  { amount: 30, label: '30 点' },
  { amount: 70, label: '烤全芒 70' },
  { amount: 120, label: '120 点' },
]
const start = ref(70)
const K = 0.03, C = 0.1 / 0.03
const left = (p0, s) => Math.max(0, (p0 + C) * Math.exp(-K * s) - C)
const empty = p0 => Math.log((p0 + C) / C) / K
const T = 120 // chart length in seconds
const W = 300, H = 120
const curve = computed(() => {
  const pts = []
  for (let s = 0; s <= T; s += 2) pts.push(`${(s / T) * W},${H - (left(start.value, s) / 120) * H}`)
  return `M${pts.join('L')}`
})
const first10 = computed(() => Math.round(start.value - left(start.value, 10)))
const done = computed(() => Math.round(empty(start.value)))
</script>

<template>
  <figure class="soul-cycle">
    <div class="soul-cycle-switch" role="group" :aria-label="t('休养死息等级')">
      <button v-for="l in levels" :key="l.key" type="button" :aria-pressed="level === l.key" @click="level = l.key">{{ t(l.label) }} · {{ Math.round(l.rate * 100) }}%</button>
    </div>
    <svg viewBox="0 0 640 318" role="img" :aria-label="t('灵魂循环示意图：溢出治疗进入灵魂池，灵魂池逐步释放为灵魂值，脱战时灵魂值换回生命，死亡时剩余生命转为灵魂值。')">
      <defs>
        <clipPath id="soul-pool-clip"><circle cx="320" cy="268" r="43" /></clipPath>
        <marker id="soul-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="sc-ink" /></marker>
      </defs>
      <!-- death: health -> soul -->
      <path d="M136 132Q320 10 504 132" class="sc-path sc-dashed" marker-end="url(#soul-arrow)" />
      <text x="320" y="58" text-anchor="middle" class="sc-label">{{ t('死亡时：剩余生命') }} × <tspan class="sc-rate">{{ pct }}</tspan></text>
      <!-- regen: soul -> health -->
      <line x1="492" y1="170" x2="150" y2="170" class="sc-path" marker-end="url(#soul-arrow)" />
      <text x="320" y="160" text-anchor="middle" class="sc-label">{{ isEnglish ? 'Out of combat: 2 Soul/s → ' : '脱战回血：每秒 2 点灵魂 → ' }}<tspan class="sc-rate">{{ heal }}</tspan>{{ isEnglish ? ' Health/s' : ' 点生命' }}</text>
      <text x="320" y="190" text-anchor="middle" class="sc-note">{{ t('受伤后 10 秒冷却；灵魂震荡期间停止') }}</text>
      <!-- overflow: health -> pool -->
      <path d="M120 212Q160 270 272 268" class="sc-path" marker-end="url(#soul-arrow)" />
      <text x="128" y="300" text-anchor="middle" class="sc-label">{{ t('生命满时的溢出治疗') }} × <tspan class="sc-rate">{{ pct }}</tspan></text>
      <!-- release: pool -> soul -->
      <path d="M368 268Q480 270 520 212" class="sc-path" marker-end="url(#soul-arrow)" />
      <text x="512" y="292" text-anchor="middle" class="sc-label">{{ t('每秒释放 0.1 + 存量 × 3%') }}</text>
      <text x="512" y="310" text-anchor="middle" class="sc-note">{{ t('先修补灵魂裂痕，再补灵魂值') }}</text>

      <g class="sc-node">
        <circle cx="100" cy="170" r="44" />
        <image :href="withBase('/icons/icon_health.webp')" x="80" y="140" width="40" height="40" />
        <text x="100" y="200" text-anchor="middle">{{ t('生命值') }}</text>
      </g>
      <g class="sc-node">
        <circle cx="540" cy="170" r="44" />
        <image :href="withBase('/icons/icon_soul.webp')" x="520" y="140" width="40" height="40" />
        <text x="540" y="200" text-anchor="middle">{{ t('灵魂值') }}</text>
      </g>
      <g class="sc-node sc-pool">
        <circle cx="320" cy="268" r="44" />
        <rect x="276" y="276" width="88" height="40" clip-path="url(#soul-pool-clip)" class="sc-water" />
        <text x="320" y="262" text-anchor="middle">{{ t('灵魂池') }}</text>
      </g>
    </svg>

    <div class="soul-cycle-foot">
      <div class="soul-pool-chart">
        <p class="soul-cycle-title">{{ t('灵魂池释放：存得越多放得越快') }}</p>
        <div class="soul-cycle-switch is-small" role="group" :aria-label="t('灵魂池初始存量')">
          <button v-for="p in pools" :key="p.amount" type="button" :aria-pressed="start === p.amount" @click="start = p.amount">{{ t(p.label) }}</button>
        </div>
        <svg :viewBox="`-16 -6 ${W + 36} ${H + 26}`" role="img" :aria-label="t('灵魂池剩余存量随时间变化的曲线')">
          <line x1="0" :y1="H" :x2="W" :y2="H" class="sc-axis" />
          <line x1="0" y1="0" x2="0" :y2="H" class="sc-axis" />
          <path :d="`${curve}L${W},${H}L0,${H}Z`" class="sc-area" />
          <path :d="curve" class="sc-curve" />
          <line :x1="(10 / T) * W" y1="0" :x2="(10 / T) * W" :y2="H" class="sc-mark" />
          <text v-for="s in [0, 30, 60, 90, 120]" :key="s" :x="(s / T) * W" :y="H + 16" text-anchor="middle" class="sc-tick">{{ s }}{{ isEnglish ? 's' : '秒' }}</text>
        </svg>
        <p class="soul-cycle-note">{{ isEnglish ? `Releases about ${first10} in the first 10 s; empty after about ${done} s.` : `前 10 秒放出约 ${first10} 点，约 ${done} 秒放完。` }}</p>
      </div>
      <dl class="soul-cycle-facts">
        <div><dt>{{ t('基础转换率') }}</dt><dd>{{ pct }}</dd></div>
        <div><dt>{{ t('脱战回血') }}</dt><dd>{{ isEnglish ? `2 Soul → ${heal} Health per second` : `每秒耗 2 点灵魂，回 ${heal} 点生命` }}</dd></div>
        <div><dt>{{ t('制作栏互换') }}</dt><dd>{{ isEnglish ? `spend 20, get ${craft} (rate × 90%)` : `消耗 20，得到 ${craft}（转换率 × 90%）` }}</dd></div>
        <div><dt>{{ t('灵魂震荡期间') }}</dt><dd>{{ t('灵魂池照常流失，但不转成灵魂值') }}</dd></div>
      </dl>
    </div>
  </figure>
</template>

<style scoped>
.ink-archive .vp-doc .soul-cycle { clear: both; margin: 20px 0 24px; padding: 16px 18px 14px; border: 1px solid var(--ink-line); border-radius: 10px; background: var(--ink-surface); }
.soul-cycle-switch { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
.ink-archive .vp-doc .soul-cycle-switch button { min-height: 34px; padding: 0 12px; border: 1px solid var(--ink-rule); border-radius: 4px; color: var(--ink-link); font-size: 13px; font-weight: 600; }
.ink-archive .vp-doc .soul-cycle-switch button[aria-pressed="true"] { border-color: var(--ink-link); background: var(--ink-paper); }
.ink-archive .vp-doc .soul-cycle-switch button:focus-visible { outline: 2px solid var(--ink-link); outline-offset: 2px; }
.ink-archive .vp-doc .soul-cycle-switch.is-small button { min-height: 30px; padding: 0 10px; font-size: 12px; }
.soul-cycle > svg { display: block; width: 100%; max-width: 640px; height: auto; margin: 0 auto; font-family: var(--ink-font); }
.sc-ink { fill: var(--ink-text); }
.sc-path { fill: none; stroke: var(--ink-text); stroke-width: 1.6; }
.sc-dashed { stroke-dasharray: 6 5; }
.sc-label { fill: var(--ink-text); font-size: 13px; font-weight: 600; }
.sc-note { fill: var(--ink-secondary); font-size: 12px; }
.sc-rate { fill: #7a5fb0; font-weight: 800; }
.sc-node circle { fill: var(--ink-paper); stroke: var(--ink-stroke); stroke-width: 1.5; }
.sc-node text { fill: var(--ink-text); font-size: 13px; font-weight: 700; }
.sc-water { fill: color-mix(in srgb, #7a5fb0 28%, transparent); }
.soul-cycle-foot { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px 24px; margin-top: 10px; padding-top: 14px; border-top: 1px solid var(--ink-line); }
.ink-archive .vp-doc .soul-cycle-title { margin: 0 0 8px; color: var(--ink-text); font-size: 14px; font-weight: 700; }
.soul-pool-chart svg { display: block; width: 100%; max-width: 340px; height: auto; font-family: var(--ink-font); }
.sc-axis { stroke: var(--ink-line); stroke-width: 1; }
.sc-area { fill: color-mix(in srgb, #7a5fb0 14%, transparent); }
.sc-curve { fill: none; stroke: #7a5fb0; stroke-width: 2; }
.sc-mark { stroke: var(--ink-muted); stroke-width: 1; stroke-dasharray: 3 3; }
.sc-tick { fill: var(--ink-secondary); font-size: 11px; }
.ink-archive .vp-doc .soul-cycle-note { margin: 6px 0 0; color: var(--ink-secondary); font-size: 13px; line-height: 1.6; }
.ink-archive .vp-doc .soul-cycle-facts { display: grid; align-content: start; gap: 8px; margin: 0; }
.ink-archive .vp-doc .soul-cycle-facts > div { margin: 0; padding: 8px 11px; border: 1px solid color-mix(in srgb, var(--ink-line) 80%, transparent); border-radius: 8px; background: color-mix(in srgb, var(--ink-paper) 72%, transparent); }
.ink-archive .vp-doc .soul-cycle-facts dt { color: var(--ink-secondary); font-size: 12px; font-weight: 600; }
.ink-archive .vp-doc .soul-cycle-facts dd { margin: 2px 0 0; color: var(--ink-text); font-size: 14px; line-height: 1.5; font-variant-numeric: tabular-nums; }
@container wiki-content (max-width: 640px) {
  .soul-cycle-foot { grid-template-columns: minmax(0, 1fr); }
}
</style>
