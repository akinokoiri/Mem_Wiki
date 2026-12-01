<script setup>
// Boss Mangelune's P2 melee as frame-driven animations (30 fps), from
// stategraphs/SGmem_yue_combat.lua and prefabs/mem_yue.lua
// (player_attack_leap.zip: atk_leap_pre 13 frames, atk_leap 35 frames;
// werewilba_actions.zip: combo swings 19 frames).
// Leap: attack_leap_pre uses segmented pre-dash speed by initial distance:
// >=6 units: 10 u/s, 4–6 units: 4 u/s, <4 units: 0 u/s (stopped by body contact).
// At takeoff it locks the target's position:
//   d >= 6: speed = clamp(d / 0.4, 15, 60) => jump distance clamp(d, 6, 24)
//   d <  6: speed = clamp(max(0, d - 0.5) / 0.4, 6, 60) => jump clamp(d - 0.5, 2.4, 24)
// Frame 12: damage within 3.5, Lunar Burn within 2.5 (only when lunar rifts are active).
// Frame 15: slides on at 15 units/s; busy ends on frame 22.
// Combo: each swing dashes 5 units/s for 5 frames and hits on frame 9; busy
// ends on frame 13, when the next swing can start. Hits reach 3 units plus
// the target's body; Total War makes each a 180° arc of radius 3. No burn on hit 3.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
const { t, isEnglish } = useWikiLocale()

const FPS = 30
const SLOW = 3
const HOLD_FRAMES = Math.round(1.8 * FPS / SLOW) // ~1.8 s real-time pause on end frame
const root = ref(null)
const tab = ref('leap')
const visible = ref(false)
const userPaused = ref(false)
const dragging = ref(false)
const playing = ref(false)
const fmt = n => (Math.round(n * 10) / 10).toString()

// ---------- leap ----------
const S = 26, BX = 60, BY = 240
const px = u => BX + u * S
const py = w => BY - w * S
const PRE = 13, LAND = 12, SLIDE_AT = 15, FREE = 22
const SLIDE_SPEED = 15, CONTACT = 1
const OUTER = 3.5, INNER = 2.5

const start = ref(9)
const move = ref('still')       // still | side | away
const when = ref('pre')         // pre | takeoff
const speed = ref(6)

// Segmented pre-dash speed from BeginLeapPreLunge (SGmem_yue_combat.lua:502-511)
const preSpeed = computed(() => start.value >= 6 ? 10 : (start.value >= 4 ? 4 : 0))

// player position at frame f (f from -PRE)
const runFrom = computed(() => when.value === 'pre' ? -PRE : 0)
const player = f => {
  const run = move.value === 'still' ? 0 : Math.max(0, f - runFrom.value) / FPS * speed.value
  return move.value === 'side' ? { u: start.value, w: run } : { u: start.value + run, w: 0 }
}
// boss pre-dash along +u toward the starting position, stopped by contact
const preDash = f => {
  const v = preSpeed.value
  if (v <= 0) return 0
  const end = Math.min(f, 0)
  if (end <= -PRE) return 0
  const whole = Math.floor(end)
  const frac = end - whole
  let u = 0
  for (let k = -PRE; k < whole; k++) {
    const p = player(k + 1)
    const next = u + v / FPS
    if (Math.hypot(p.u - next, p.w) < CONTACT) return u
    u = next
  }
  if (frac > 0 && whole < 0) {
    const p = player(end)
    const next = u + (v / FPS) * frac
    if (Math.hypot(p.u - next, p.w) >= CONTACT) {
      u = next
    } else if (Math.abs(p.w) < CONTACT) {
      const limit = p.u - Math.sqrt(Math.max(0, CONTACT * CONTACT - p.w * p.w))
      if (limit > u) u = limit
    }
  }
  return u
}
const takeoff = computed(() => ({ u: preDash(0), w: 0 }))
const lock = computed(() => player(0))
const dir = computed(() => {
  const dx = lock.value.u - takeoff.value.u, dw = lock.value.w - takeoff.value.w
  const d = Math.hypot(dx, dw) || 1
  return { u: dx / d, w: dw / d, d }
})
// Segmented takeoff jump distance from attack_leap onenter (SGmem_yue_combat.lua:606-613)
const jump = computed(() => {
  const d = dir.value.d
  if (d >= 6) return Math.min(24, Math.max(6, d))
  return Math.min(24, Math.max(2.4, d - 0.5))
})
const landing = computed(() => ({ u: takeoff.value.u + dir.value.u * jump.value, w: takeoff.value.w + dir.value.w * jump.value }))
const boss = f => {
  if (f <= 0) return { u: preDash(f), w: 0, air: false }
  if (f < LAND) {
    const k = f / LAND
    return { u: takeoff.value.u + (landing.value.u - takeoff.value.u) * k, w: takeoff.value.w + (landing.value.w - takeoff.value.w) * k, air: true, lift: Math.sin(Math.PI * k) }
  }
  const slide = Math.max(0, Math.min(f, FREE) - SLIDE_AT) / FPS * SLIDE_SPEED
  return { u: landing.value.u + dir.value.u * slide, w: landing.value.w + dir.value.w * slide, air: false }
}
const gapAtLanding = computed(() => {
  const p = player(LAND)
  return Math.hypot(p.u - landing.value.u, p.w - landing.value.w)
})
const outcome = computed(() => gapAtLanding.value <= INNER ? 'burn' : gapAtLanding.value <= OUTER ? 'hit' : 'safe')

const LEAP_START = -PRE - 4
const END = FREE + 4
const frame = ref(END)

const f = computed(() => Math.min(frame.value, END))
const B = computed(() => boss(Math.max(-PRE, f.value)))
const P = computed(() => player(Math.max(-PRE, f.value)))
const landed = computed(() => f.value >= LAND)
const phase = computed(() => {
  const v = f.value
  if (v < -PRE) return isEnglish.value ? 'Ready' : '准备'
  if (v < 0) {
    if (preSpeed.value === 0) return isEnglish.value ? 'Wind-up: stationary (< 4 units, no pre-dash)' : '前摇：原地蓄力（< 4 码不前滑）'
    return isEnglish.value ? `Wind-up: pre-dash at ${preSpeed.value} units/s` : `前摇：以 ${preSpeed.value} 码/秒朝你前滑`
  }
  if (v < LAND) return isEnglish.value ? 'In the air: landing spot is locked' : '起跳：落点已锁定'
  if (v < SLIDE_AT) return isEnglish.value ? 'Landing check' : '落地判定'
  return isEnglish.value ? 'Slides on (no damage)' : '前滑（无伤害）'
})
const frameText = computed(() => {
  const v = Math.round(Math.max(-PRE, Math.min(f.value, FREE)))
  return isEnglish.value ? `frame ${v}` : `第 ${v} 帧`
})
const outcomeText = computed(() => {
  const g = fmt(gapAtLanding.value)
  if (outcome.value === 'safe') return isEnglish.value ? `${g} units from the landing spot: dodged` : `落地时离落点 ${g} 码：躲开`
  if (outcome.value === 'burn') return isEnglish.value ? `${g} units from the landing spot: hit (Lunar Burn if rifts open)` : `落地时离落点 ${g} 码：被击中（裂隙开启时灼烧）`
  return isEnglish.value ? `${g} units from the landing spot: hit` : `落地时离落点 ${g} 码：被击中`
})
// timeline strip
const TL0 = -PRE, TL1 = FREE
const tlx = v => ((v - TL0) / (TL1 - TL0)) * 100

// ---------- combo ----------
const CS = 40, CX = 60, CY = 120
const cx = u => CX + u * CS
const DASH_SPEED = 5, DASH_FRAMES = 5, HIT = 9, CHAIN = 13, REACH = 3, BODY = 0.5
const TARGET_U = 3
const COMBO_CONTACT = 1.2
const totalWar = ref(false)
const COMBO_START = -4
const comboEnd = CHAIN * 2 + 19
const cframe = ref(comboEnd)
const cf = computed(() => Math.min(cframe.value, comboEnd))

const comboBoss = v => {
  let u = 0
  for (let k = 0; k < 3; k++) {
    const local = v - k * CHAIN
    u += Math.max(0, Math.min(local, DASH_FRAMES)) / FPS * DASH_SPEED
  }
  return Math.min(u, TARGET_U - COMBO_CONTACT)
}
const swings = computed(() => [0, 1, 2].map(k => {
  const at = k * CHAIN + HIT
  const bu = comboBoss(at)
  return { k, at, bu, done: cf.value >= at, flash: cf.value >= at && cf.value < at + 5, reaches: TARGET_U - bu <= REACH + BODY }
}))
const cBoss = computed(() => comboBoss(Math.max(0, cf.value)))
const comboPhase = computed(() => {
  const v = cf.value
  if (v < 0) return isEnglish.value ? 'Ready' : '准备'
  if (v >= CHAIN * 2 + HIT) return isEnglish.value ? 'Swing 3 frame 9: 10 s weakness starts (unless Rage spent)' : '第 3 击第 9 帧判定：起算 10 秒虚弱（未耗怒）'
  const k = Math.min(2, Math.floor(v / CHAIN))
  return isEnglish.value ? `Swing ${k + 1}` : `第 ${k + 1} 击`
})

// ---------- shared auto-play & loop controller ----------
let raf = 0
let lastTime = 0
let observer = null
let reduceMotion = false

function stopRaf() {
  cancelAnimationFrame(raf)
  raf = 0
  lastTime = 0
  playing.value = false
}

function tick(now) {
  if (!playing.value) return
  const dt = lastTime ? Math.min(0.1, (now - lastTime) / 1000) : 0
  lastTime = now
  const step = dt * FPS / SLOW
  if (tab.value === 'leap') {
    const next = frame.value + step
    if (reduceMotion && next >= END) {
      frame.value = END
      stopRaf()
      return
    }
    frame.value = next >= END + HOLD_FRAMES ? LEAP_START : next
  } else {
    const next = cframe.value + step
    if (reduceMotion && next >= comboEnd) {
      cframe.value = comboEnd
      stopRaf()
      return
    }
    cframe.value = next >= comboEnd + HOLD_FRAMES ? COMBO_START : next
  }
  raf = requestAnimationFrame(tick)
}

function startLoop() {
  if (playing.value) return
  if (tab.value === 'leap' && frame.value >= END) {
    frame.value = LEAP_START
  } else if (tab.value === 'combo' && cframe.value >= comboEnd) {
    cframe.value = COMBO_START
  }
  playing.value = true
  lastTime = 0
  raf = requestAnimationFrame(tick)
}

function syncPlayback() {
  const pageVisible = typeof document === 'undefined' || !document.hidden
  if (!visible.value || !pageVisible || userPaused.value || dragging.value) {
    stopRaf()
  } else if (!reduceMotion) {
    startLoop()
  }
}

function togglePlay() {
  if (playing.value) {
    userPaused.value = true
    stopRaf()
  } else {
    userPaused.value = false
    startLoop()
  }
}

function restartActive() {
  if (reduceMotion) {
    stopRaf()
    frame.value = END
    cframe.value = comboEnd
    return
  }
  userPaused.value = false
  if (tab.value === 'leap') frame.value = LEAP_START
  else cframe.value = COMBO_START
  if (!playing.value && visible.value) startLoop()
}

function selectTab(next) {
  if (tab.value === next) return
  tab.value = next
  restartActive()
}

function onDistanceInput() {
  dragging.value = true
  stopRaf()
  frame.value = END
}

function onDistanceChange() {
  dragging.value = false
  restartActive()
}

function onVisibilityChange() {
  syncPlayback()
}

onMounted(() => {
  reduceMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  if (typeof IntersectionObserver !== 'undefined' && root.value) {
    observer = new IntersectionObserver(([entry]) => {
      visible.value = entry.isIntersecting
      syncPlayback()
    }, { threshold: 0.25 })
    observer.observe(root.value)
  } else {
    visible.value = true
    syncPlayback()
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibilityChange)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  if (typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', onVisibilityChange)
  }
  stopRaf()
})
</script>

<template>
  <figure ref="root" class="mechanic-diagram moon-melee">
    <div class="moon-melee-tabs" role="group" :aria-label="t('P2 近战招式')">
      <button type="button" :aria-pressed="tab === 'leap'" @click="selectTab('leap')">{{ t('跳劈') }}</button>
      <button type="button" :aria-pressed="tab === 'combo'" @click="selectTab('combo')">{{ t('三连击') }}</button>
    </div>

    <template v-if="tab === 'leap'">
      <svg viewBox="0 0 640 340" role="img" :aria-label="t('跳劈动画：前摇 13 帧按出招距离分段前滑（≥6 码 10 码/秒、4～6 码 4 码/秒、<4 码不前滑），起跳时锁定目标位置，第 12 帧落地，3.5 码内造成伤害、裂隙开启时 2.5 码内附加月光灼烧。')">
        <defs>
          <pattern id="moon-leap-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" class="md-hatch" /></pattern>
          <marker id="moon-leap-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="md-ink-fill" /></marker>
        </defs>
        <line :x1="px(0)" :y1="BY" :x2="px(21)" :y2="BY" class="md-guide" />

        <!-- landing zone: dashed outline once locked, filled when it lands -->
        <g v-if="f >= 0" class="ml-zone" :class="{ 'is-live': landed }">
          <circle :cx="px(landing.u)" :cy="py(landing.w)" :r="OUTER * S" class="ml-outer" />
          <circle :cx="px(landing.u)" :cy="py(landing.w)" :r="INNER * S" class="ml-inner" />
        </g>
        <g v-if="f >= 0">
          <circle :cx="px(lock.u)" :cy="py(lock.w)" r="12" class="ml-lock" />
          <text :x="px(lock.u)" :y="py(lock.w) + 28" text-anchor="middle" class="md-note ml-halo">{{ t('锁定点') }}</text>
          <path :d="`M${px(takeoff.u)} ${py(takeoff.w)}L${px(landing.u)} ${py(landing.w)}`" class="ml-flight" />
        </g>

        <!-- player -->
        <g class="ml-player" :class="landed ? `is-${outcome}` : ''" :transform="`translate(${px(P.u)} ${py(P.w)})`">
          <circle r="9" />
          <text y="-15" text-anchor="middle" class="md-label ml-halo">{{ t('你') }}</text>
        </g>

        <!-- boss -->
        <g :transform="`translate(${px(B.u)} ${py(B.w) - (B.air ? B.lift * 26 : 0)})`">
          <ellipse v-if="B.air" cx="0" :cy="B.lift * 26" rx="16" ry="5" class="ml-shadow" />
          <image :href="withBase('/icons/icon_mem_yue.webp')" x="-24" y="-24" width="48" height="48" />
        </g>
        <text :x="px(0)" :y="BY + 44" text-anchor="middle" class="md-note">{{ t('芒伊月起点') }}</text>

        <text x="16" y="24" class="md-label">{{ phase }}</text>
        <text x="624" y="24" text-anchor="end" class="md-note">{{ frameText }}</text>
        <text v-if="landed" x="16" y="48" class="md-label ml-result" :class="`is-${outcome}`">{{ outcomeText }}</text>
        <text v-if="f >= 0" x="624" y="48" text-anchor="end" class="md-note">{{ isEnglish ? `Takeoff distance ${fmt(dir.d)} → jump ${fmt(jump)} units` : `起跳距离 ${fmt(dir.d)} 码 → 跳跃 ${fmt(jump)} 码` }}</text>
      </svg>

      <div class="ml-timeline" aria-hidden="true">
        <span class="ml-tl-pre" :style="{ left: `${tlx(-PRE)}%`, width: `${tlx(0) - tlx(-PRE)}%` }">{{ t('前摇 13 帧') }}</span>
        <span class="ml-tl-air" :style="{ left: `${tlx(0)}%`, width: `${tlx(LAND) - tlx(0)}%` }">{{ t('飞行 12 帧') }}</span>
        <span class="ml-tl-slide" :style="{ left: `${tlx(SLIDE_AT)}%`, width: `${tlx(FREE) - tlx(SLIDE_AT)}%` }">{{ t('前滑') }}</span>
        <i class="ml-tl-head" :style="{ left: `${tlx(Math.max(TL0, Math.min(f, TL1)))}%` }" />
      </div>

      <div class="moon-melee-controls">
        <label class="ml-range">
          <span>{{ isEnglish ? `Distance when she starts: ${fmt(start)} units` : `出招时你离她 ${fmt(start)} 码` }}</span>
          <input v-model.number="start" type="range" min="2" max="10" step="0.5" @input="onDistanceInput" @change="onDistanceChange" />
        </label>
        <div class="ml-choice" role="group" :aria-label="t('你的走位')">
          <button v-for="m in [['still', '站着不动'], ['side', '横着跑'], ['away', '往外跑']]" :key="m[0]" type="button" :aria-pressed="move === m[0]" @click="move = m[0]; restartActive()">{{ t(m[1]) }}</button>
        </div>
        <div v-if="move !== 'still'" class="ml-choice" role="group" :aria-label="t('开始跑的时机')">
          <button type="button" :aria-pressed="when === 'pre'" @click="when = 'pre'; restartActive()">{{ t('看到前摇就跑') }}</button>
          <button type="button" :aria-pressed="when === 'takeoff'" @click="when = 'takeoff'; restartActive()">{{ t('起跳后才跑') }}</button>
          <button type="button" :aria-pressed="speed === 6" @click="speed = 6; restartActive()">{{ t('常规 6 码/秒') }}</button>
          <button type="button" :aria-pressed="speed === 8.1" @click="speed = 8.1; restartActive()">{{ t('兽化 8.1 码/秒') }}</button>
        </div>
        <button type="button" class="ml-play" @click="togglePlay">{{ playing ? t('暂停演示') : t('播放演示') }}</button>
      </div>
      <figcaption>{{ t('按游戏内节奏放慢 3 倍播放。前摇 13 帧按初始距离分段前滑（≥6 码 10 码/秒、4～6 码 4 码/秒、<4 码不前滑，碰到目标即停）；起跳距离 <6 码时落点向回收缩 0.5 码（最短仍跳 2.4 码）。空中飞行仅 0.4 秒，常规跑速只够跑开 2.4 码；裂隙开启时中心 2.5 码附加月光灼烧。') }}</figcaption>
    </template>

    <template v-else>
      <svg viewBox="0 0 640 250" role="img" :aria-label="t('三连击动画：每击向前冲约 0.8 码，第 9 帧命中，最快每 13 帧接下一击；开启全面战争后每击为前方 180°、半径 3 码的范围攻击。')">
        <defs>
          <pattern id="moon-combo-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" class="md-hatch" /></pattern>
        </defs>
        <line :x1="CX" :y1="CY" :x2="cx(13)" :y2="CY" class="md-guide" />
        <g v-for="s in swings" :key="s.k">
          <path v-if="totalWar && s.done" :d="`M${cx(s.bu)} ${CY - REACH * CS}A${REACH * CS} ${REACH * CS} 0 0 1 ${cx(s.bu)} ${CY + REACH * CS}Z`" class="ml-arc" :class="{ 'is-flash': s.flash }" />
          <line v-if="!totalWar && s.done" :x1="cx(s.bu) + 22" :y1="CY" :x2="cx(TARGET_U) - 10" :y2="CY" class="ml-strike" :class="{ 'is-flash': s.flash }" />
        </g>
        <g class="ml-player" :class="{ 'is-hit': swings.some(s => s.flash) }" :transform="`translate(${cx(TARGET_U)} ${CY})`">
          <circle r="9" />
          <text y="-16" text-anchor="middle" class="md-label ml-halo">{{ t('你') }}</text>
        </g>
        <g :transform="`translate(${cx(cBoss)} ${CY})`">
          <image :href="withBase('/icons/icon_mem_yue.webp')" x="-24" y="-24" width="48" height="48" />
        </g>
        <g v-for="s in swings" :key="'m' + s.k">
          <circle v-if="s.done" :cx="cx(s.bu)" :cy="CY + 34" r="4" class="ml-step" />
          <text v-if="s.done" :x="cx(s.bu)" :y="CY + 52" text-anchor="middle" class="md-note">{{ s.k + 1 }}</text>
        </g>
        <text x="16" y="24" class="md-label">{{ comboPhase }}</text>
        <text x="16" y="240" class="md-note ml-halo">{{ t('目标定点、未耗怒示意；三击共前冲约 2.5 码，常规命中击退、无月光灼烧') }}</text>
        <text v-if="totalWar" x="624" y="240" text-anchor="end" class="md-note ml-danger ml-halo">{{ t('全面战争：前方 180° · 半径 3 码') }}</text>
      </svg>
      <div class="moon-melee-controls">
        <label class="moon-melee-check"><input v-model="totalWar" type="checkbox" @change="restartActive" />{{ t('开启全面战争') }}</label>
        <button type="button" class="ml-play" @click="togglePlay">{{ playing ? t('暂停演示') : t('播放演示') }}</button>
      </div>
      <figcaption>{{ t('按游戏内节奏放慢 3 倍播放（示意按目标定点、未耗怒）。每击先向前冲 5 帧，第 9 帧判定，第 13 帧起可接下一击；默认只打锁定目标，攻击距离 3 码并计入目标体积，常规命中附带击退。第 3 击第 9 帧判定时（不论是否命中）起算 10 秒虚弱，若消耗怒气则免除虚弱并直接接招。') }}</figcaption>
    </template>
  </figure>
</template>

<style scoped>
.moon-melee-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.ink-archive .vp-doc .mechanic-diagram .moon-melee-tabs button[aria-pressed="true"],
.ink-archive .vp-doc .mechanic-diagram .ml-choice button[aria-pressed="true"] { border-color: var(--ink-link); background: var(--ink-paper); }
.ml-zone { opacity: .55; }
.ml-zone.is-live { opacity: 1; }
.ml-outer { fill: none; stroke: var(--ink-danger); stroke-width: 1.5; stroke-dasharray: 6 5; }
.ml-inner { fill: none; stroke: var(--ink-danger); stroke-width: 1.2; stroke-dasharray: 4 4; }
.is-live .ml-outer { fill: url(#moon-leap-hatch); stroke-dasharray: none; }
.is-live .ml-inner { fill: color-mix(in srgb, var(--ink-danger) 20%, transparent); }
.ml-lock { fill: none; stroke: var(--ink-link); stroke-width: 1.5; stroke-dasharray: 3 3; }
.ml-flight { stroke: var(--ink-text); stroke-width: 1.2; stroke-dasharray: 2 5; opacity: .5; }
.ml-shadow { fill: var(--ink-text); opacity: .18; }
.ml-player circle { fill: var(--ink-link); }
.ml-player.is-hit circle, .ml-player.is-burn circle { fill: var(--ink-danger); }
.ml-player.is-safe circle { fill: var(--ink-tip); }
.ml-halo { paint-order: stroke; stroke: var(--ink-surface); stroke-width: 4px; stroke-linejoin: round; }
.ml-result { paint-order: stroke; stroke: var(--ink-surface); stroke-width: 4px; }
.ml-result.is-hit, .ml-result.is-burn { fill: var(--ink-danger); }
.ml-result.is-safe { fill: var(--ink-tip); }
.ml-danger { fill: var(--ink-danger); }
.ml-arc { fill: url(#moon-combo-hatch); stroke: var(--ink-danger); stroke-width: 1.2; opacity: .35; transition: opacity .2s; }
.ml-arc.is-flash { opacity: 1; }
.ml-strike { stroke: var(--ink-danger); stroke-width: 3; stroke-linecap: round; opacity: .25; }
.ml-strike.is-flash { opacity: 1; }
.ml-step { fill: var(--ink-surface); stroke: var(--ink-stroke); stroke-width: 1.5; }
.ml-timeline { position: relative; height: 22px; margin: 6px 0 0; border-radius: 3px; background: var(--ink-soft); font-size: 11px; }
.ml-timeline span { position: absolute; top: 0; bottom: 0; display: flex; align-items: center; justify-content: center; overflow: hidden; white-space: nowrap; color: var(--ink-text); }
.ml-tl-pre { background: color-mix(in srgb, var(--ink-warning) 22%, transparent); }
.ml-tl-air { background: color-mix(in srgb, var(--ink-danger) 22%, transparent); }
.ml-tl-slide { background: color-mix(in srgb, var(--ink-muted) 22%, transparent); }
.ml-tl-head { position: absolute; top: -3px; bottom: -3px; width: 2px; margin-left: -1px; background: var(--ink-link); }
.moon-melee-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin-top: 12px; color: var(--ink-secondary); font-size: 13px; }
.ml-range { display: flex; flex: 1 1 100%; align-items: center; gap: 12px; }
.ml-range input { flex: 1; accent-color: var(--ink-link); }
.ml-choice { display: flex; flex-wrap: wrap; gap: 6px; }
.ink-archive .vp-doc .mechanic-diagram .ml-choice button { min-height: 32px; padding: 0 10px; font-size: 12px; }
.ink-archive .vp-doc .mechanic-diagram .ml-play { margin-left: auto; }
.moon-melee-check { display: flex; align-items: center; gap: 6px; cursor: pointer; }
.moon-melee-check input { accent-color: var(--ink-link); }
@media (prefers-reduced-motion: reduce) {
  .ml-arc { transition: none; }
}
</style>
