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
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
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

// Accelerated closed-loop demo using real game UI badges and conversion math:
// Phase 1 (0.0–2.6s): out-of-combat regen heals 45 → 75 HP, draining 30/rate Soul.
// Phase 2 (2.6–5.3s): at full HP, eats 3 Dragonpies (+40 overheal each) into Soul Pool.
// Phase 3 (5.3–8.7s): Soul Pool drains via dP/dt = -(0.1 + 0.03P) (accelerated) into Soul.
// Phase 4 (8.7–11.4s): takes a -30 HP hit (75 → 45) triggering the 10s hit cooldown.
const MAX_HP = 75
const MAX_SOUL = 150
const START_HP = 45
const START_SOUL = 120
const HIT_DAMAGE = 30
const PIE_HEAL = 40
const PIE_TIMES = [2.85, 3.65, 4.45]
const PHASE1_END = 2.6
const PHASE2_END = 5.3
const PHASE3_END = 8.7
const CYCLE_END = 11.4

const root = ref(null)
const playing = ref(false)
const visible = ref(false)
const badgeArtRequested = ref(false)
const userPaused = ref(false)
const reduceMotion = ref(false)
const simTime = ref(6.2) // clean mid-cycle still frame for SSR / reduced-motion

// SVG images cannot use native lazy loading; keep their labels and geometry in SSR.
const asset = name => badgeArtRequested.value ? withBase(`/ui/soul-continuation/${name}.webp`) : undefined

// Evaluate exact resource state at time `sec` in [0, CYCLE_END) for a given rate.
// Pool release runs on an accelerated clock (~26× game speed) so the whole cycle fits ~11.4s.
function evaluateCycle(sec, r) {
  const clamped = ((sec % CYCLE_END) + CYCLE_END) % CYCLE_END
  const soulCost = HIT_DAMAGE / r // 100 / 60 / 42.86
  const soulAfterRegen = Math.max(0, START_SOUL - soulCost)

  if (clamped < PHASE1_END) {
    const p = clamped / PHASE1_END
    return {
      phase: 'regen',
      phaseProgress: p,
      hp: START_HP + HIT_DAMAGE * p,
      soul: START_SOUL - soulCost * p,
      pool: 0,
      pieCount: 0,
      piePulse: 0,
      hitFlash: 0,
      hitCooldown: 0,
    }
  }

  // Simulate pie overheal injections + accelerated pool release across [PHASE1_END, PHASE3_END]
  const poolPerPie = PIE_HEAL * r
  const releaseSpeed = 28 // accelerated game-seconds per demo-second during release
  const gentleSpeed = 4   // slight release while eating pies
  const dt = 0.02
  let pool = 0
  let soul = soulAfterRegen
  let pieCount = 0
  let lastPieAge = 99
  const simEnd = Math.min(clamped, PHASE3_END)

  for (let t = PHASE1_END; t < simEnd; t += dt) {
    const step = Math.min(dt, simEnd - t)
    for (const pt of PIE_TIMES) {
      if (pt >= t && pt < t + step) {
        pool += poolPerPie
        pieCount++
      }
    }
    if (pool > 0) {
      const mult = t < PHASE2_END ? gentleSpeed : releaseSpeed
      const release = Math.min(pool, (0.1 + K * pool) * step * mult)
      pool = Math.max(0, pool - release)
      soul = Math.min(MAX_SOUL, soul + release)
    }
  }

  for (const pt of PIE_TIMES) {
    if (clamped >= pt) lastPieAge = Math.min(lastPieAge, clamped - pt)
  }

  if (clamped < PHASE2_END) {
    return {
      phase: 'overflow',
      phaseProgress: (clamped - PHASE1_END) / (PHASE2_END - PHASE1_END),
      hp: MAX_HP,
      soul,
      pool,
      pieCount,
      piePulse: lastPieAge < 0.55 ? 1 - lastPieAge / 0.55 : 0,
      hitFlash: 0,
      hitCooldown: 0,
    }
  }

  if (clamped < PHASE3_END) {
    // Finish draining any tiny tail smoothly by PHASE3_END
    const p = (clamped - PHASE2_END) / (PHASE3_END - PHASE2_END)
    if (p > 0.92 && pool > 0) {
      const drain = pool * ((p - 0.92) / 0.08)
      soul = Math.min(MAX_SOUL, soul + drain)
      pool = Math.max(0, pool - drain)
    }
    return {
      phase: 'release',
      phaseProgress: p,
      hp: MAX_HP,
      soul,
      pool,
      pieCount: 3,
      piePulse: 0,
      hitFlash: 0,
      hitCooldown: 0,
    }
  }

  // Phase 4: take hit (-30 HP) at PHASE3_END + 0.15s, show accelerated 10s cooldown
  const p4 = clamped - PHASE3_END
  const hitAt = 0.15
  const hitAge = p4 - hitAt
  const hp = hitAge >= 0 ? START_HP : MAX_HP
  const cdDuration = CYCLE_END - PHASE3_END - hitAt
  const hitCooldown = hitAge >= 0 ? Math.max(0, 10 * (1 - hitAge / cdDuration)) : 0
  // Smoothly glide Soul back to START_SOUL in the final 0.55s so the next cycle is seamless
  const resetWindow = 0.55
  const timeLeft = CYCLE_END - clamped
  let displaySoul = soul
  if (timeLeft < resetWindow) {
    const blend = 1 - timeLeft / resetWindow
    const eased = blend * blend * (3 - 2 * blend)
    displaySoul = soul + (START_SOUL - soul) * eased
  }

  return {
    phase: 'hit',
    phaseProgress: p4 / (CYCLE_END - PHASE3_END),
    hp,
    soul: displaySoul,
    pool: 0,
    pieCount: 3,
    piePulse: 0,
    hitFlash: hitAge >= 0 && hitAge < 0.75 ? 1 - hitAge / 0.75 : 0,
    hitCooldown,
  }
}

const state = computed(() => evaluateCycle(simTime.value, rate.value))

// Liquid clip coordinates inside each 56×56 badge placed at y=126 (exported liquid y=43..149 of 192)
const BADGE_Y = 126
const BADGE_SIZE = 56
const badgeClipY = ratio => BADGE_Y + BADGE_SIZE * ((149 - 106 * Math.max(0, Math.min(1, ratio))) / 192)
const healthClipY = computed(() => badgeClipY(state.value.hp / MAX_HP))
const soulClipY = computed(() => badgeClipY(state.value.soul / MAX_SOUL))

// Pool liquid height inside bottom circle (cy=268, r=43 -> y=225..311)
const POOL_VISUAL_CAP = 84 // 3 Dragonpies × 40 × 70%
const poolWaterY = computed(() => {
  const ratio = Math.min(1, state.value.pool / POOL_VISUAL_CAP)
  return 311 - ratio * 82
})

// Quadratic Bezier point helper for traveling energy orbs along active arrows
function quadPoint(x0, y0, cx, cy, x1, y1, u) {
  const k = 1 - u
  return {
    x: k * k * x0 + 2 * k * u * cx + u * u * x1,
    y: k * k * y0 + 2 * k * u * cy + u * u * y1,
  }
}

const regenBeads = computed(() => {
  if (state.value.phase !== 'regen') return []
  const base = (simTime.value * 0.95) % 1
  return [base, (base + 0.5) % 1].map(u => ({ x: 486 - (486 - 154) * u, y: 170 }))
})
const overflowBeads = computed(() => {
  if (state.value.phase !== 'overflow') return []
  const beads = []
  for (const pt of PIE_TIMES) {
    const age = simTime.value - pt
    if (age >= 0 && age <= 0.65) {
      beads.push(quadPoint(124, 214, 164, 270, 274, 268, age / 0.65))
    }
  }
  return beads
})
const releaseBeads = computed(() => {
  if (state.value.phase !== 'release' && !(state.value.phase === 'overflow' && state.value.pool > 0.5)) return []
  const base = (simTime.value * 0.85) % 1
  return [base, (base + 0.5) % 1].map(u => quadPoint(366, 268, 476, 270, 516, 214, u))
})

const phaseCaption = computed(() => {
  switch (state.value.phase) {
    case 'regen': return t('① 脱战回血：消耗灵魂值恢复生命')
    case 'overflow': return t('② 满血连吃火龙果派（×3）：溢出治疗汇入灵魂池')
    case 'release': return t('③ 灵魂池释放：按存量加速转化为灵魂值')
    case 'hit': return t('④ 受到攻击 −30：触发 10 秒脱战回血冷却')
    default: return ''
  }
})

let frame = 0
let lastTime = 0
let observer = null
const stopFrame = () => {
  cancelAnimationFrame(frame)
  frame = 0
  lastTime = 0
}
function tick(now) {
  const delta = lastTime ? Math.min(64, now - lastTime) / 1000 : 0
  lastTime = now
  simTime.value = (simTime.value + delta) % CYCLE_END
  frame = requestAnimationFrame(tick)
}
function syncLoop() {
  stopFrame()
  const hidden = typeof document !== 'undefined' && document.hidden
  if (playing.value && visible.value && !hidden) {
    frame = requestAnimationFrame(tick)
  }
}
function togglePlay() {
  if (playing.value) {
    userPaused.value = true
    playing.value = false
  } else {
    userPaused.value = false
    playing.value = true
  }
}
function pickLevel(key) {
  level.value = key
  if (playing.value) simTime.value = 0
}

watch([playing, visible], syncLoop)

function onVisibilityChange() {
  syncLoop()
}

onMounted(() => {
  reduceMotion.value = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduceMotion.value) {
    simTime.value = 0
    playing.value = true
  }
  document.addEventListener('visibilitychange', onVisibilityChange)
  if (typeof IntersectionObserver !== 'undefined' && root.value) {
    observer = new IntersectionObserver(([entry]) => {
      visible.value = entry.isIntersecting
      if (entry.isIntersecting) badgeArtRequested.value = true
    }, { threshold: 0.15 })
    observer.observe(root.value)
  } else {
    visible.value = true
    badgeArtRequested.value = true
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibilityChange)
  stopFrame()
})
</script>

<template>
  <figure ref="root" class="soul-cycle">
    <div class="soul-cycle-bar">
      <div class="soul-cycle-switch" role="group" :aria-label="t('休养死息等级')">
        <button v-for="l in levels" :key="l.key" type="button" :aria-pressed="level === l.key" @click="pickLevel(l.key)">{{ t(l.label) }} · {{ Math.round(l.rate * 100) }}%</button>
      </div>
      <div class="soul-cycle-controls">
        <span class="soul-cycle-speed">{{ t('加速演示') }}</span>
        <button type="button" class="soul-cycle-play" :aria-pressed="playing" @click="togglePlay">
          {{ playing ? t('暂停演示') : t('播放演示') }}
        </button>
      </div>
    </div>

    <p class="soul-cycle-stage" aria-live="off">
      <span class="stage-dot" :class="`is-${state.phase}`" aria-hidden="true"></span>
      <span>{{ phaseCaption }}</span>
    </p>

    <svg viewBox="0 0 640 326" role="img" :aria-label="t('灵魂循环示意图：溢出治疗进入灵魂池，灵魂池逐步释放为灵魂值，脱战时灵魂值换回生命，死亡时剩余生命转为灵魂值。')">
      <defs>
        <clipPath id="soul-pool-clip"><circle cx="320" cy="268" r="43" /></clipPath>
        <clipPath id="sc-health-fill-clip">
          <rect x="72" :y="healthClipY" width="56" :height="Math.max(0, BADGE_Y + BADGE_SIZE - healthClipY)" />
        </clipPath>
        <clipPath id="sc-soul-fill-clip">
          <rect x="512" :y="soulClipY" width="56" :height="Math.max(0, BADGE_Y + BADGE_SIZE - soulClipY)" />
        </clipPath>
        <marker id="soul-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="sc-ink" /></marker>
        <marker id="soul-arrow-lunar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="sc-ink-lunar" /></marker>
        <marker id="soul-arrow-pool" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="sc-ink-pool" /></marker>
      </defs>

      <!-- death: health -> soul -->
      <path d="M138 132Q320 12 502 132" class="sc-path sc-dashed" marker-end="url(#soul-arrow)" />
      <text x="320" y="56" text-anchor="middle" class="sc-label">{{ t('死亡时：剩余生命') }} × <tspan class="sc-rate">{{ pct }}</tspan></text>

      <!-- regen: soul -> health -->
      <line
        x1="486" y1="170" x2="154" y2="170"
        class="sc-path"
        :class="{ 'is-active-lunar': state.phase === 'regen', 'is-blocked': state.phase === 'hit' && state.hitCooldown > 0 }"
        :marker-end="state.phase === 'regen' ? 'url(#soul-arrow-lunar)' : 'url(#soul-arrow)'"
      />
      <text x="320" y="156" text-anchor="middle" class="sc-label">{{ isEnglish ? 'Out of combat: 2 Soul/s → ' : '脱战回血：每秒 2 点灵魂 → ' }}<tspan class="sc-rate">{{ heal }}</tspan>{{ isEnglish ? ' Health/s' : ' 点生命' }}</text>
      <text v-if="state.phase === 'hit' && state.hitCooldown > 0" x="320" y="191" text-anchor="middle" class="sc-cd-note">{{ t('受击冷却') }} {{ Math.ceil(state.hitCooldown) }}s</text>
      <text v-else x="320" y="191" text-anchor="middle" class="sc-note">{{ t('受伤后 10 秒冷却；灵魂震荡期间停止') }}</text>

      <!-- overflow: health -> pool -->
      <path
        d="M124 214Q164 270 274 268"
        class="sc-path"
        :class="{ 'is-active-pool': state.phase === 'overflow' }"
        :marker-end="state.phase === 'overflow' ? 'url(#soul-arrow-pool)' : 'url(#soul-arrow)'"
      />
      <text x="128" y="302" text-anchor="middle" class="sc-label">{{ t('生命满时的溢出治疗') }} × <tspan class="sc-rate">{{ pct }}</tspan></text>
      <g v-if="state.phase === 'overflow' && state.pieCount > 0" class="sc-event-pill" :style="{ opacity: 0.72 + state.piePulse * 0.28 }">
        <rect x="148" y="228" width="106" height="22" rx="11" />
        <text x="201" y="243" text-anchor="middle">{{ t('火龙果派 +40') }} ×{{ state.pieCount }}</text>
      </g>

      <!-- release: pool -> soul -->
      <path
        d="M366 268Q476 270 516 214"
        class="sc-path"
        :class="{ 'is-active-pool': state.phase === 'release' || (state.phase === 'overflow' && state.pool > 0.5) }"
        :marker-end="state.phase === 'release' || (state.phase === 'overflow' && state.pool > 0.5) ? 'url(#soul-arrow-pool)' : 'url(#soul-arrow)'"
      />
      <text x="512" y="294" text-anchor="middle" class="sc-label">{{ t('每秒释放 0.1 + 存量 × 3%') }}</text>
      <text x="512" y="313" text-anchor="middle" class="sc-note">{{ t('先修补灵魂裂痕，再补灵魂值') }}</text>

      <!-- traveling energy orbs -->
      <circle v-for="(b, i) in regenBeads" :key="`rg-${i}`" :cx="b.x" :cy="b.y" r="4.5" class="sc-bead-lunar" />
      <circle v-for="(b, i) in overflowBeads" :key="`ov-${i}`" :cx="b.x" :cy="b.y" r="4.5" class="sc-bead-pool" />
      <circle v-for="(b, i) in releaseBeads" :key="`rl-${i}`" :cx="b.x" :cy="b.y" r="4.5" class="sc-bead-pool" />

      <!-- Health node with live in-game liquid badge -->
      <g class="sc-node" :class="{ 'is-hit': state.hitFlash > 0.05 }">
        <text x="100" y="112" text-anchor="middle" class="sc-node-title">{{ t('生命值') }}</text>
        <circle cx="100" cy="170" r="48" />
        <image :href="asset('backing')" x="72" :y="BADGE_Y" :width="BADGE_SIZE" :height="BADGE_SIZE" />
        <image :href="asset('health-fill')" x="72" :y="BADGE_Y" :width="BADGE_SIZE" :height="BADGE_SIZE" clip-path="url(#sc-health-fill-clip)" />
        <image :href="asset('frame')" x="72" :y="BADGE_Y" :width="BADGE_SIZE" :height="BADGE_SIZE" />
        <image :href="asset('health-icon')" x="72" :y="BADGE_Y" :width="BADGE_SIZE" :height="BADGE_SIZE" />
        <text x="100" y="201" text-anchor="middle" class="sc-value">{{ Math.round(state.hp) }} / {{ MAX_HP }}</text>
        <text v-if="state.hitFlash > 0.05" x="100" :y="134 - (1 - state.hitFlash) * 14" text-anchor="middle" class="sc-hit-float" :style="{ opacity: state.hitFlash }">−{{ HIT_DAMAGE }}</text>
      </g>

      <!-- Soul node with live in-game liquid badge -->
      <g class="sc-node">
        <text x="540" y="112" text-anchor="middle" class="sc-node-title">{{ t('灵魂值') }}</text>
        <circle cx="540" cy="170" r="48" />
        <image :href="asset('backing')" x="512" :y="BADGE_Y" :width="BADGE_SIZE" :height="BADGE_SIZE" />
        <image :href="asset('soul-fill')" x="512" :y="BADGE_Y" :width="BADGE_SIZE" :height="BADGE_SIZE" clip-path="url(#sc-soul-fill-clip)" />
        <image :href="asset('frame')" x="512" :y="BADGE_Y" :width="BADGE_SIZE" :height="BADGE_SIZE" />
        <image :href="asset('soul-icon')" x="512" :y="BADGE_Y" :width="BADGE_SIZE" :height="BADGE_SIZE" />
        <text x="540" y="201" text-anchor="middle" class="sc-value">{{ Math.round(state.soul) }} / {{ MAX_SOUL }}</text>
      </g>

      <!-- Soul Pool node with live water fill -->
      <g class="sc-node sc-pool">
        <circle cx="320" cy="268" r="44" />
        <rect x="276" :y="poolWaterY" width="88" :height="Math.max(0, 314 - poolWaterY)" clip-path="url(#soul-pool-clip)" class="sc-water" />
        <text x="320" y="263" text-anchor="middle" class="sc-node-title">{{ t('灵魂池') }}</text>
        <text x="320" y="283" text-anchor="middle" class="sc-value">{{ Math.round(state.pool) }}</text>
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
          <line x1="0" :y1="0" :x2="0" :y2="H" class="sc-axis" />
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
.soul-cycle-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; margin-bottom: 8px; }
.soul-cycle-switch { display: flex; flex-wrap: wrap; gap: 8px; }
.soul-cycle-controls { display: flex; align-items: center; gap: 8px; }
.soul-cycle-speed { font-size: 12px; color: var(--ink-muted); }
.ink-archive .vp-doc .soul-cycle-switch button,
.ink-archive .vp-doc .soul-cycle-play { min-height: 34px; padding: 0 12px; border: 1px solid var(--ink-rule); border-radius: 4px; color: var(--ink-link); font-size: 13px; font-weight: 600; cursor: pointer; }
.ink-archive .vp-doc .soul-cycle-switch button[aria-pressed="true"] { border-color: var(--ink-link); background: var(--ink-paper); }
.ink-archive .vp-doc .soul-cycle-switch button:focus-visible,
.ink-archive .vp-doc .soul-cycle-play:focus-visible { outline: 2px solid var(--ink-link); outline-offset: 2px; }
.ink-archive .vp-doc .soul-cycle-switch.is-small { margin-bottom: 8px; }
.ink-archive .vp-doc .soul-cycle-switch.is-small button { min-height: 30px; padding: 0 10px; font-size: 12px; }
.ink-archive .vp-doc .soul-cycle-stage { display: flex; align-items: center; gap: 8px; margin: 0 0 6px; padding: 6px 10px; border-radius: 6px; background: color-mix(in srgb, var(--ink-paper) 75%, transparent); color: var(--ink-secondary); font-size: 13px; line-height: 1.45; }
.stage-dot { flex: 0 0 8px; width: 8px; height: 8px; border-radius: 50%; background: var(--ink-muted); }
.stage-dot.is-regen { background: var(--ink-lunar); }
.stage-dot.is-overflow,
.stage-dot.is-release { background: var(--ink-pool); }
.stage-dot.is-hit { background: var(--ink-danger); }
.soul-cycle > svg { display: block; width: 100%; max-width: 640px; height: auto; margin: 0 auto; font-family: var(--ink-font); }
.sc-ink { fill: var(--ink-text); }
.sc-ink-lunar { fill: var(--ink-lunar); }
.sc-ink-pool { fill: var(--ink-pool); }
.sc-path { fill: none; stroke: var(--ink-text); stroke-width: 1.6; transition: stroke .2s ease, stroke-width .2s ease, opacity .2s ease; }
.sc-path.is-active-lunar { stroke: var(--ink-lunar); stroke-width: 2.4; }
.sc-path.is-active-pool { stroke: var(--ink-pool); stroke-width: 2.4; }
.sc-path.is-blocked { stroke: var(--ink-muted); stroke-dasharray: 4 4; opacity: .65; }
.sc-dashed { stroke-dasharray: 6 5; }
.sc-label { fill: var(--ink-text); font-size: 13px; font-weight: 600; }
.sc-note { fill: var(--ink-secondary); font-size: 12px; }
.sc-cd-note { fill: var(--ink-danger); font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; }
.sc-rate { fill: var(--ink-pool); font-weight: 800; }
.sc-node circle { fill: var(--ink-paper); stroke: var(--ink-stroke); stroke-width: 1.5; transition: stroke .15s ease, stroke-width .15s ease; }
.sc-node.is-hit circle { stroke: var(--ink-danger); stroke-width: 2.6; }
.sc-node-title { fill: var(--ink-text); font-size: 13px; font-weight: 700; }
.sc-value { fill: var(--ink-secondary); font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; }
.sc-hit-float { fill: var(--ink-danger); font-size: 14px; font-weight: 800; font-variant-numeric: tabular-nums; }
.sc-water { fill: color-mix(in srgb, var(--ink-pool) 34%, transparent); }
.sc-bead-lunar { fill: var(--ink-lunar); }
.sc-bead-pool { fill: var(--ink-pool); }
.sc-event-pill rect { fill: color-mix(in srgb, var(--ink-pool) 14%, var(--ink-paper)); stroke: color-mix(in srgb, var(--ink-pool) 45%, var(--ink-line)); stroke-width: 1; }
.sc-event-pill text { fill: var(--ink-text); font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums; }
.soul-cycle-foot { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px 24px; margin-top: 10px; padding-top: 14px; border-top: 1px solid var(--ink-line); }
.ink-archive .vp-doc .soul-cycle-title { margin: 0 0 8px; color: var(--ink-text); font-size: 14px; font-weight: 700; }
.soul-pool-chart svg { display: block; width: 100%; max-width: 340px; height: auto; font-family: var(--ink-font); }
.sc-axis { stroke: var(--ink-line); stroke-width: 1; }
.sc-area { fill: color-mix(in srgb, var(--ink-pool) 14%, transparent); }
.sc-curve { fill: none; stroke: var(--ink-pool); stroke-width: 2; }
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
