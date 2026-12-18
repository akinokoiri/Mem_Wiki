<script setup>
// Boss Mangelune's P2 melee as frame-driven animations (30 fps), from
// stategraphs/SGmem_yue_combat.lua and prefabs/mem_yue.lua
// (player_attack_leap.zip: atk_leap_pre 13 frames, atk_leap 35 frames;
// werewilba_actions.zip: combo swings 19 frames).
// Leap: attack_leap_pre locks the target's ground position on enter and uses
// segmented pre-dash speed by initial distance:
// >=6 units: 10 u/s, 4–6 units: 4 u/s, <4 units: 0 u/s (stopped by body contact).
// At takeoff it measures remaining distance d from takeoff to the locked spot:
//   d >= 6: speed = clamp(d / 0.4, 15, 60) => jump distance clamp(d, 6, 24)
//   d <  6: speed = clamp(max(0, d - 0.5) / 0.4, 6, 60) => jump clamp(d - 0.5, 2.4, 24)
// Frame 12: damage within 3.5, Lunar Burn within 2.5 (only when lunar rifts are active).
// Frame 15: slides on at 15 units/s; busy ends on frame 22.
// Combo: each swing dashes 5 units/s for 5 frames and hits a permanent 180°
// frontal arc of radius 3 (+ target physics radius) on frame 9; frame 13
// unlocks chaining (or early retreat to safe outer edge on swing 3 after
// committing 10 s weakness at frame 9). No burn on hit 3.
// Counter (SGmem_yue_combat.lua:232-369): P2 weakened melee counter warns
// 0.32 s base, +0.20 s (0.52 s) with unbroken reflect armor, +0.26 s (0.58 s)
// with unbroken bramble/thorns armor (against non-resistant attackers), then
// resolves on frame 4 (~0.13 s); opportunity_attack swipes attackers within
// 3 units (6 s CD, 12 s memory) on frame 9 without dropping the primary target.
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

// Segmented pre-dash speed from BeginLeapPreLunge (SGmem_yue_combat.lua:814-831)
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
const lock = computed(() => player(-PRE))
const dir = computed(() => {
  const dx = lock.value.u - takeoff.value.u, dw = lock.value.w - takeoff.value.w
  const d = Math.hypot(dx, dw) || 1
  return { u: dx / d, w: dw / d, d }
})
// Segmented takeoff jump distance from attack_leap onenter (SGmem_yue_combat.lua:932-946)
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
    if (preSpeed.value === 0) return isEnglish.value ? 'Wind-up: position locked, stationary (< 4 units, no pre-dash)' : '前摇：已锁定位置，原地蓄力（< 4 码不前滑）'
    return isEnglish.value ? `Wind-up: position locked, pre-dash at ${preSpeed.value} units/s` : `前摇：已锁定位置，以 ${preSpeed.value} 码/秒朝锁定点前滑`
  }
  if (v < LAND) return isEnglish.value ? 'In the air: leaping toward the locked spot' : '起跳：朝锁定点跃进'
  if (v < SLIDE_AT) return isEnglish.value ? 'Landing check' : '落地判定'
  return isEnglish.value ? 'Slides on (no damage)' : '前滑（无伤害）'
})
const frameText = computed(() => {
  const v = Math.max(-PRE, Math.min(f.value, FREE))
  const sec = (v / FPS).toFixed(2)
  const signed = Number(sec) > 0 ? `+${sec}` : sec
  return isEnglish.value ? `${signed}s` : `${signed} 秒`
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
const CS = 40, CX = 60, CY = 158
const cx = u => CX + u * CS
const DASH_SPEED = 5, DASH_FRAMES = 5, HIT = 9, CHAIN = 13, REACH = 3, BODY = 0.5
const TARGET_U = 3.6
const COMBO_CONTACT = 1.2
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
  if (v >= CHAIN * 2 + CHAIN) return isEnglish.value ? 'Swing 3 ends: 10s weakness & retreats to safe distance (unless Rage spent)' : '第 3 击结束：进入 10 秒虚弱并后撤拉开距离（未消耗怒气）'
  if (v >= CHAIN * 2 + HIT) return isEnglish.value ? 'Swing 3 hit check: 10s weakness begins (unless Rage spent)' : '第 3 击命中判定：进入 10 秒虚弱（未消耗怒气）'
  const k = Math.min(2, Math.floor(v / CHAIN))
  return isEnglish.value ? `Swing ${k + 1}` : `第 ${k + 1} 击`
})

// ---------- counter & foot-side swipe ----------
const counterArmor = ref('base') // base | reflect | thorn
const COUNTER_BASE = 0.32
const COUNTER_STRIKE = 4 / FPS
const COUNTER_AXIS = 0.76
const counterCases = {
  base: { bonus: 0, total: 0.32, label: '常规护甲（0.32 秒）', note: '无反伤硬直，预警 0.32 秒后立刻挥击' },
  reflect: { bonus: 0.20, total: 0.52, label: '反伤护甲（0.52 秒）', note: '芒伊月身穿未失效的反伤护甲（如亮茄盔甲）时，预警延长 0.20 秒以抵消攻击者的反伤硬直' },
  thorn: { bonus: 0.26, total: 0.58, label: '荆棘护甲（0.58 秒）', note: '芒伊月身穿未失效的荆棘类护甲（且攻击者无荆棘免疫）时，预警延长 0.26 秒以抵消攻击者的反伤硬直' },
}
const activeCounter = computed(() => counterCases[counterArmor.value])
const ctX = sec => 36 + (sec / COUNTER_AXIS) * 568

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
  if (playing.value || tab.value === 'counter') return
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
  if (!visible.value || !pageVisible || userPaused.value || dragging.value || tab.value === 'counter') {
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
  if (tab.value === 'counter') {
    stopRaf()
    return
  }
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
      <button type="button" :aria-pressed="tab === 'counter'" @click="selectTab('counter')">{{ t('虚弱反击与近身挥击') }}</button>
    </div>

    <template v-if="tab === 'leap'">
      <svg viewBox="0 0 640 340" role="img" :aria-label="t('跳劈动画：前摇开始时锁定目标位置并按初始距离调整前滑，起跳后朝锁定点跃进 0.4 秒落地，对 3.5 码内造成伤害，月亮裂隙开启时中心 2.5 码内附加月光灼烧。')">
        <defs>
          <pattern id="moon-leap-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" class="md-hatch" /></pattern>
          <marker id="moon-leap-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="md-ink-fill" /></marker>
        </defs>
        <line :x1="px(0)" :y1="BY" :x2="px(21)" :y2="BY" class="md-guide" />

        <!-- landing zone: dashed outline at takeoff, filled when it lands -->
        <g v-if="f >= 0" class="ml-zone" :class="{ 'is-live': landed }">
          <circle :cx="px(landing.u)" :cy="py(landing.w)" :r="OUTER * S" class="ml-outer" />
          <circle :cx="px(landing.u)" :cy="py(landing.w)" :r="INNER * S" class="ml-inner" />
        </g>
        <g v-if="f >= -PRE">
          <circle :cx="px(lock.u)" :cy="py(lock.w)" r="12" class="ml-lock" />
          <text :x="px(lock.u)" :y="py(lock.w) + 28" text-anchor="middle" class="md-note ml-halo">{{ t('锁定点') }}</text>
        </g>
        <path v-if="f >= 0" :d="`M${px(takeoff.u)} ${py(takeoff.w)}L${px(landing.u)} ${py(landing.w)}`" class="ml-flight" />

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
        <text v-if="f >= 0" x="624" y="48" text-anchor="end" class="md-note">{{ isEnglish ? `Takeoff to lock ${fmt(dir.d)} → jump ${fmt(jump)} units` : `起跳距锁定点 ${fmt(dir.d)} 码 → 跳跃 ${fmt(jump)} 码` }}</text>
      </svg>

      <div class="ml-timeline" aria-hidden="true">
        <span class="ml-tl-pre" :style="{ left: `${tlx(-PRE)}%`, width: `${tlx(0) - tlx(-PRE)}%` }">{{ t('前摇（约 0.43 秒）') }}</span>
        <span class="ml-tl-air" :style="{ left: `${tlx(0)}%`, width: `${tlx(LAND) - tlx(0)}%` }">{{ t('跃进（0.40 秒）') }}</span>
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
      <figcaption>{{ t('按游戏内节奏放慢 3 倍播放。前摇开始时即锁定目标位置，不会追踪后续横向走位；起跳时按到锁定点的剩余距离计算跳跃，近距离会自动缩短跳跃距离（最短仍跳 2.4 码）以避免越过锁定点。若等起跳后才跑，空中跃进约 0.4 秒内常规跑速只够跑开约 2.4 码；落地对 3.5 码内造成伤害并扑灭 5.5 码内所有火焰与营火，月亮裂隙开启时中心 2.5 码内命中目标还会附加月光灼烧。') }}</figcaption>
    </template>

    <template v-else-if="tab === 'combo'">
      <svg viewBox="0 0 640 314" role="img" :aria-label="t('三连击动画：连续三次前冲挥砍，每次对前方 180°、半径 3 码扇形范围造成近战伤害。')">
        <defs>
          <pattern id="moon-combo-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" class="md-hatch" /></pattern>
        </defs>
        <line :x1="CX" :y1="CY" :x2="cx(13)" :y2="CY" class="md-guide" />
        <g v-for="s in swings" :key="s.k">
          <path v-if="s.done" :d="`M${cx(s.bu)} ${CY - REACH * CS}A${REACH * CS} ${REACH * CS} 0 0 1 ${cx(s.bu)} ${CY + REACH * CS}Z`" class="ml-arc" :class="{ 'is-flash': s.flash }" />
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
        <text x="16" y="22" class="md-label ml-halo">{{ comboPhase }}</text>
        <text x="16" y="300" class="md-note ml-halo">{{ t('按目标原地不动、未消耗怒气示意；三击共前冲约 2.5 码，命中击退、不附带月光灼烧') }}</text>
        <text x="624" y="300" text-anchor="end" class="md-note ml-danger ml-halo">{{ t('每击扇形范围：前方 180° · 半径 3 码') }}</text>
      </svg>
      <div class="moon-melee-controls">
        <button type="button" class="ml-play" @click="togglePlay">{{ playing ? t('暂停演示') : t('播放演示') }}</button>
      </div>
      <figcaption>{{ t('按游戏内节奏放慢 3 倍播放（按目标原地不动、未消耗怒气示意）。连续三次前冲挥砍，每次对前方 180°、半径 3 码扇形范围造成近战伤害并击退目标（另计目标体积）。第 3 击结束后进入 10 秒虚弱状态（消耗怒气则免除虚弱直接衔接下一招），并先退到安全距离后再停下喘息。') }}</figcaption>
    </template>

    <template v-else>
      <svg viewBox="0 0 640 314" role="img" :aria-label="t('二阶段反击示意图：芒伊月虚弱期间受到 4 码内攻击触发近战反击时常态预警 0.32 秒，芒伊月身穿未失效的反伤护甲时延至 0.52 秒、荆棘类护甲时延至 0.58 秒；追击主目标时若近期攻击过她的敌人进入 3 码内，会向其挥击一次（冷却 6 秒）且不放弃主目标。')">
        <defs>
          <marker id="moon-counter-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="md-ink-fill" /></marker>
        </defs>

        <!-- Section 1: reflective-armor extended counter warning timeline -->
        <text x="16" y="24" class="md-label">{{ t('虚弱近战反击 · 反伤护甲延长预警') }}</text>
        <text x="624" y="24" text-anchor="end" class="md-note">{{ isEnglish ? `Warning ${activeCounter.total.toFixed(2)}s before strike` : `预警 ${activeCounter.total.toFixed(2)} 秒后挥击` }}</text>

        <rect x="36" y="48" width="568" height="28" rx="4" class="ml-ct-track" />
        <rect
          v-if="activeCounter.bonus > 0"
          :x="ctX(0)"
          y="48"
          :width="ctX(activeCounter.bonus) - ctX(0)"
          height="28"
          rx="4"
          class="ml-ct-bonus"
        />
        <rect
          :x="ctX(activeCounter.bonus)"
          y="48"
          :width="ctX(activeCounter.total) - ctX(activeCounter.bonus)"
          height="28"
          rx="4"
          class="ml-ct-base"
        />
        <rect
          :x="ctX(activeCounter.total)"
          y="48"
          :width="ctX(activeCounter.total + COUNTER_STRIKE) - ctX(activeCounter.total)"
          height="28"
          rx="4"
          class="ml-ct-hit"
        />

        <text
          v-if="activeCounter.bonus > 0"
          :x="(ctX(0) + ctX(activeCounter.bonus)) / 2"
          y="66"
          text-anchor="middle"
          class="md-note"
        >{{ isEnglish ? `+${activeCounter.bonus.toFixed(2)}s stun` : `+${activeCounter.bonus.toFixed(2)}s 硬直` }}</text>
        <text
          :x="(ctX(activeCounter.bonus) + ctX(activeCounter.total)) / 2"
          y="66"
          text-anchor="middle"
          class="md-note"
        >{{ isEnglish ? '0.32s dodge window' : '0.32s 完整躲避窗' }}</text>
        <text
          :x="(ctX(activeCounter.total) + ctX(activeCounter.total + COUNTER_STRIKE)) / 2"
          y="66"
          text-anchor="middle"
          class="md-note"
        >{{ t('出刀') }}</text>

        <line x1="36" y1="86" x2="604" y2="86" class="md-guide" />
        <g v-for="sec in [0, 0.2, 0.32, 0.52, 0.58, 0.72]" :key="sec">
          <line :x1="ctX(sec)" y1="82" :x2="ctX(sec)" y2="90" class="md-guide-solid" />
          <text :x="ctX(sec)" y="104" text-anchor="middle" class="md-note">{{ sec.toFixed(2) }}s</text>
        </g>
        <text x="16" y="126" class="md-note">{{ t(activeCounter.note) }}</text>

        <!-- Divider -->
        <line x1="16" y1="146" x2="624" y2="146" class="md-guide" />

        <!-- Section 2: 3-unit / 6s close swipe schematic -->
        <text x="16" y="170" class="md-label">{{ t('追击途中的近身挥击（3 码 · 6 秒冷却）') }}</text>
        <text x="624" y="170" text-anchor="end" class="md-note">{{ t('不放弃当前主目标') }}</text>

        <circle cx="190" cy="232" r="44" class="ml-swipe-ring" />
        <line x1="224" y1="232" x2="520" y2="232" class="ml-flight" marker-end="url(#moon-counter-arrow)" />
        <text x="378" y="222" text-anchor="middle" class="md-note">{{ t('保持追击主目标') }}</text>

        <g transform="translate(190 232)">
          <image :href="withBase('/icons/icon_mem_yue.webp')" x="-22" y="-22" width="44" height="44" />
        </g>
        <g transform="translate(158 216)" class="ml-swipe-mob">
          <circle r="8" />
          <text x="-14" y="-6" text-anchor="end" class="md-note ml-halo">{{ t('3 码内其他敌人') }}</text>
        </g>
        <g transform="translate(544 232)" class="ml-player">
          <circle r="9" />
          <text y="-15" text-anchor="middle" class="md-label ml-halo">{{ t('主目标') }}</text>
        </g>
        <text x="190" y="296" text-anchor="middle" class="md-note">{{ t('进入 3 码内：挥击一次后继续追击主目标') }}</text>
      </svg>

      <div class="moon-melee-controls">
        <div class="ml-choice" role="group" :aria-label="t('反伤护甲类型')">
          <button
            v-for="(item, key) in counterCases"
            :key="key"
            type="button"
            :aria-pressed="counterArmor === key"
            @click="counterArmor = key"
          >{{ t(item.label) }}</button>
        </div>
      </div>
      <figcaption>{{ t('芒伊月在二阶段虚弱期间受到 4 码内攻击触发近战反击时，常态预警 0.32 秒；若她未处于位面实体降格，且自身所穿的反伤或荆棘类护甲会让攻击者产生反伤硬直，预警会自动延长至 0.52 秒或 0.58 秒以留出躲避时间。追击主目标尚未进入射程时，若近期攻击过她的其他敌对生物贴近至 3 码内，她会在不放弃主目标的前提下向其挥击一次（冷却 6 秒）。') }}</figcaption>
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
.ml-step { fill: var(--ink-surface); stroke: var(--ink-stroke); stroke-width: 1.5; }
.ml-timeline { position: relative; height: 22px; margin: 6px 0 0; border-radius: 3px; background: var(--ink-soft); font-size: 11px; }
.ml-timeline span { position: absolute; top: 0; bottom: 0; display: flex; align-items: center; justify-content: center; overflow: hidden; white-space: nowrap; color: var(--ink-text); }
.ml-tl-pre { background: color-mix(in srgb, var(--ink-warning) 22%, transparent); }
.ml-tl-air { background: color-mix(in srgb, var(--ink-danger) 22%, transparent); }
.ml-tl-slide { background: color-mix(in srgb, var(--ink-muted) 22%, transparent); }
.ml-tl-head { position: absolute; top: -3px; bottom: -3px; width: 2px; margin-left: -1px; background: var(--ink-link); }
.ml-ct-track { fill: var(--ink-soft); stroke: var(--ink-line); stroke-width: 1; }
.ml-ct-bonus { fill: color-mix(in srgb, var(--ink-brass) 28%, var(--ink-paper)); stroke: var(--ink-brass); stroke-width: 1.2; }
.ml-ct-base { fill: color-mix(in srgb, var(--ink-warning) 24%, var(--ink-paper)); stroke: var(--ink-warning); stroke-width: 1.2; }
.ml-ct-hit { fill: color-mix(in srgb, var(--ink-danger) 28%, var(--ink-paper)); stroke: var(--ink-danger); stroke-width: 1.2; }
.ml-swipe-ring { fill: color-mix(in srgb, var(--ink-danger) 10%, transparent); stroke: var(--ink-danger); stroke-width: 1.4; stroke-dasharray: 5 4; }
.ml-swipe-mob circle { fill: var(--ink-danger); }
.moon-melee-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin-top: 12px; color: var(--ink-secondary); font-size: 13px; }
.ml-range { display: flex; flex: 1 1 100%; align-items: center; gap: 12px; }
.ml-range input { flex: 1; accent-color: var(--ink-link); }
.ml-choice { display: flex; flex-wrap: wrap; gap: 6px; }
.ink-archive .vp-doc .mechanic-diagram .ml-choice button { min-height: 32px; padding: 0 10px; font-size: 12px; }
.ink-archive .vp-doc .mechanic-diagram .ml-play { margin-left: auto; }
@media (prefers-reduced-motion: reduce) {
  .ml-arc { transition: none; }
}
</style>
