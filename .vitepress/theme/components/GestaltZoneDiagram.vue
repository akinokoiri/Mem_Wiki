<script setup>
// Where the Boss Mangelune's three Gestalt Fields land, drawn to scale from
// MEM_DoGhostAttack (util/mem_util_combat.lua) and mem_lunar_strike_zone.lua:
// wave 1 at 60% of the Boss-target line; waves 2 and 3 at 0.8 s / 1.6 s take
// the target's position then, lead it by 0.5 s / 0.8 s of velocity and shift
// 2.5 / 4.0 units toward its sideways movement (a fixed side when it has none).
// Each field warns for 37 frames, then deals damage for 3 s within 3.5 units.
// Reduced motion shows the finished picture and permits one manual pass.
// Otherwise the timeline auto-plays while visible and loops after an end hold.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
const { t } = useWikiLocale()

const S = 22                  // px per unit
const BX = 92, BY = 345       // Mangelune
const DIST = 10               // Boss-target distance used in the drawing
const R = 3.5                 // field radius
const ARM = 37 / 30           // warning before damage
const RUN = 6                 // run speed for the strafing case
const END = 3.2, SLOW = 1.6   // simulated seconds, playback slowdown
const HOLD = 1.8 / SLOW       // pause at final frame before looping (~1.8 s real time)
const CYCLE = END + HOLD
const AXIS = 6                // timeline length in seconds
const TL_X = 300, TL_W = 320

const x = u => BX + u * S
const y = w => BY - w * S
const tlx = s => TL_X + (s / AXIS) * TL_W
const ROW = y(DIST)

const root = ref(null)
const scenario = ref('strafe')
const playing = ref(false)
const userPaused = ref(false)
const visible = ref(false)
const now = ref(null)
const speed = computed(() => scenario.value === 'strafe' ? RUN : 0)
const targetU = s => speed.value * s

const zones = computed(() => [
  { n: 1, at: 0, u: 0, w: DIST * 0.6 },
  { n: 2, at: 0.8, u: targetU(0.8) + speed.value * 0.5 + 2.5, w: DIST },
  { n: 3, at: 1.6, u: targetU(1.6) + speed.value * 0.8 + 4.0, w: DIST },
])
const zoneState = z => now.value === null || now.value >= z.at + ARM ? 'on' : now.value >= z.at ? 'warn' : 'off'

const target = computed(() => targetU(now.value ?? 0))
const hit = computed(() => now.value !== null && zones.value.some(z =>
  zoneState(z) === 'on' && Math.hypot(target.value - z.u, DIST - z.w) <= R))

const ghosts = computed(() => scenario.value === 'strafe'
  ? [0, 0.8, 1.6].map(s => ({ s, u: targetU(s) }))
  : [])

let frame = 0
let lastTime = 0
let cursor = 0
let observer = null
let reduceMotion = false

const stopRaf = () => {
  cancelAnimationFrame(frame)
  frame = 0
  lastTime = 0
  playing.value = false
}

function tick(time) {
  if (!playing.value) return
  const dt = lastTime ? Math.min(0.1, (time - lastTime) / 1000) : 0
  lastTime = time
  const next = cursor + dt / SLOW
  if (reduceMotion && next >= END) {
    cursor = END
    now.value = END
    stopRaf()
    return
  }
  cursor = next % CYCLE
  now.value = Math.min(cursor, END)
  frame = requestAnimationFrame(tick)
}

function startLoop() {
  if (playing.value) return
  if (now.value === null || (reduceMotion && cursor >= END)) {
    cursor = 0
    now.value = 0
  }
  playing.value = true
  lastTime = 0
  frame = requestAnimationFrame(tick)
}

function syncPlayback() {
  const pageVisible = typeof document === 'undefined' || !document.hidden
  if (!visible.value || !pageVisible || userPaused.value) {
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

function pick(name) {
  scenario.value = name
  if (reduceMotion) {
    stopRaf()
    now.value = null
    return
  }
  userPaused.value = false
  cursor = 0
  now.value = 0
  if (!playing.value && visible.value) startLoop()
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
  <figure ref="root" class="mechanic-diagram gestalt-diagram">
    <div class="gz-switch" role="group" :aria-label="t('目标的走位')">
      <button type="button" :aria-pressed="scenario === 'strafe'" @click="pick('strafe')">{{ t('持续横移') }}</button>
      <button type="button" :aria-pressed="scenario === 'still'" @click="pick('still')">{{ t('站着不动') }}</button>
    </div>
    <svg viewBox="0 0 640 380" role="img" :aria-label="t('示意图：虚影侵蚀区的三个落点。第一个落在芒伊月与目标连线的 60% 处；第二、三个在 0.8 秒、1.6 秒后按目标当时的位置和速度落下，预判 0.5 秒、0.8 秒的走位，再朝横移方向偏出 2.5 码、4.0 码。')">
      <defs>
        <pattern id="gestalt-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" class="md-hatch" /></pattern>
        <marker id="gestalt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="md-ink-fill" /></marker>
      </defs>

      <line :x1="BX" :y1="BY" :x2="BX" :y2="ROW" class="md-guide" />
      <line v-if="scenario === 'strafe'" :x1="x(0)" :y1="ROW" :x2="x(RUN * END)" :y2="ROW" class="md-arrow gz-path" marker-end="url(#gestalt-arrow)" />

      <g v-for="z in zones" :key="z.n" class="md-zone" :class="{ 'is-on': zoneState(z) === 'on', 'is-warn': zoneState(z) === 'warn' }">
        <circle :cx="x(z.u)" :cy="y(z.w)" :r="R * S" />
        <text :x="x(z.u)" :y="y(z.w) - 32" text-anchor="middle">{{ z.n }}</text>
      </g>
      <text :x="x(R) + 8" :y="y(DIST * 0.6) + 66" class="md-note gz-halo">{{ t('① 连线 60% 处') }}</text>

      <!-- strafing: how far each wave leads the target -->
      <g v-if="scenario === 'strafe'" class="gz-dims">
        <g v-for="(d, i) in [{ from: 0.8, lead: 0.5, side: 2.5 }, { from: 1.6, lead: 0.8, side: 4.0 }]" :key="i">
          <line :x1="x(RUN * d.from)" :y1="ROW + 10" :x2="x(RUN * d.from)" :y2="226 + i * 26" class="gz-leader" />
          <line :x1="x(zones[i + 1].u)" :y1="ROW" :x2="x(zones[i + 1].u)" :y2="226 + i * 26" class="gz-leader" />
          <path :d="`M${x(RUN * d.from)} ${226 + i * 26}H${x(RUN * (d.from + d.lead))}`" class="md-guide-solid" />
          <path :d="`M${x(RUN * (d.from + d.lead))} ${226 + i * 26}H${x(zones[i + 1].u)}`" class="gz-offset" />
          <path :d="`M${x(RUN * (d.from + d.lead))} ${221 + i * 26}v10`" class="md-guide-solid" />
          <text :x="(x(RUN * d.from) + x(RUN * (d.from + d.lead))) / 2" :y="221 + i * 26" text-anchor="middle" class="md-note gz-halo">{{ t(d.lead === 0.5 ? '预判 0.5 秒' : '预判 0.8 秒') }}</text>
          <text :x="(x(RUN * (d.from + d.lead)) + x(zones[i + 1].u)) / 2" :y="221 + i * 26" text-anchor="middle" class="md-note gz-halo gz-offset-text">{{ t(d.side === 2.5 ? '+2.5 码' : '+4.0 码') }}</text>
        </g>
      </g>

      <!-- standing still: both shifts go to the same fixed side -->
      <g v-else class="gz-dims">
        <g v-for="(z, i) in zones.slice(1)" :key="z.n">
          <line :x1="x(z.u)" :y1="ROW" :x2="x(z.u)" :y2="20 + i * 18" class="gz-leader" />
          <path :d="`M${x(0)} ${20 + i * 18}H${x(z.u)}`" class="gz-offset" />
          <text :x="x(z.u) + 6" :y="24 + i * 18" class="md-note gz-halo gz-offset-text">{{ t(z.n === 2 ? '+2.5 码' : '+4.0 码') }}</text>
        </g>
        <line :x1="x(0)" :y1="ROW" :x2="x(0)" :y2="20" class="gz-leader" />
      </g>

      <g v-for="g in ghosts" :key="g.s">
        <circle :cx="x(g.u)" :cy="ROW" r="4" class="gz-ghost" />
        <text :x="x(g.u)" :y="ROW - 12" text-anchor="middle" class="md-note gz-halo">{{ g.s === 0 ? t('0 秒') : g.s === 0.8 ? t('0.8 秒') : t('1.6 秒') }}</text>
      </g>

      <image :href="withBase('/icons/icon_mem_yue.webp')" :x="BX - 28" :y="BY - 28" width="56" height="56" />
      <text :x="BX + 34" :y="BY + 5" class="md-label">{{ t('芒伊月') }}</text>

      <g class="gz-target" :class="{ 'is-hit': hit }">
        <circle :cx="x(target)" :cy="ROW" r="9" class="md-target" />
        <text :x="x(target)" :y="ROW + 28" text-anchor="middle" class="md-label md-target-text gz-halo">{{ hit ? t('受到伤害') : t('目标') }}</text>
      </g>

      <!-- timeline: warning, then 3 s of damage -->
      <g class="gz-timeline">
        <g v-for="(z, i) in zones" :key="z.n">
          <text :x="TL_X - 10" :y="317 + i * 16" text-anchor="end" class="gz-tl-label">{{ z.n }}</text>
          <rect :x="tlx(z.at)" :y="308 + i * 16" :width="tlx(ARM) - TL_X" height="10" class="gz-tl-warn" />
          <rect :x="tlx(z.at + ARM)" :y="308 + i * 16" :width="tlx(3) - TL_X" height="10" class="gz-tl-hit" />
        </g>
        <path :d="`M${TL_X} 360H${TL_X + TL_W}`" class="md-guide-solid" />
        <path v-for="s in [0, 0.8, 1.6]" :key="s" :d="`M${tlx(s)} 356v8`" class="md-guide-solid" />
        <text v-for="s in [0, 0.8, 1.6]" :key="'l' + s" :x="tlx(s)" y="376" text-anchor="middle" class="md-note">{{ s }}</text>
        <text :x="TL_X + TL_W" y="376" text-anchor="end" class="md-note">{{ t('秒') }}</text>
        <rect :x="tlx(0)" y="290" width="16" height="8" class="gz-tl-warn" />
        <text :x="tlx(0) + 22" y="298" class="md-note">{{ t('预警约 1.2 秒') }}</text>
        <rect :x="tlx(2.7)" y="290" width="16" height="8" class="gz-tl-hit" />
        <text :x="tlx(2.7) + 22" y="298" class="md-note">{{ t('伤害 3 秒') }}</text>
        <line v-if="now !== null" :x1="tlx(now)" y1="302" :x2="tlx(now)" y2="364" class="gz-playhead" />
      </g>
    </svg>
    <figcaption>
      <span v-if="scenario === 'strafe'">{{ t('以 6 码/秒朝同一侧横移：② ③ 都落在前进方向上，开始造成伤害时目标正好跑进圈内。') }}</span>
      <span v-else>{{ t('不横移时 ② ③ 偏向固定一侧：② 偏 2.5 码，仍罩住目标；③ 偏 4 码，边缘离目标约 0.5 码。') }}</span>
      <button type="button" @click="togglePlay">{{ playing ? t('暂停演示') : t('播放演示') }}</button>
    </figcaption>
  </figure>
</template>

<style scoped>
.gz-switch { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.ink-archive .vp-doc .mechanic-diagram .gz-switch button[aria-pressed="true"] { border-color: var(--ink-link); background: var(--ink-paper); }
.md-zone.is-warn { opacity: 1; transform: none; }
.md-zone.is-warn circle { fill: none; stroke-dasharray: 6 5; }
.md-zone text { paint-order: stroke; stroke: var(--ink-surface); stroke-width: 4px; }
.gz-halo { paint-order: stroke; stroke: var(--ink-surface); stroke-width: 4px; stroke-linejoin: round; }
.gz-path { stroke-dasharray: 4 5; opacity: .6; }
.gz-leader { stroke: var(--ink-muted); stroke-width: 1; stroke-dasharray: 2 3; }
.gz-offset { stroke: var(--ink-danger); stroke-width: 2; fill: none; }
.gz-offset-text { fill: var(--ink-danger); font-weight: 600; }
.gz-ghost { fill: var(--ink-surface); stroke: var(--ink-link); stroke-width: 1.5; }
.gz-target .md-target { transition: fill .15s ease; }
.gz-target.is-hit .md-target, .gz-target.is-hit text { fill: var(--ink-danger); }
.gz-tl-label { fill: var(--ink-danger); font-size: 12px; font-weight: 800; }
.gz-tl-warn { fill: none; stroke: var(--ink-danger); stroke-width: 1; stroke-dasharray: 3 2; }
.gz-tl-hit { fill: url(#gestalt-hatch); stroke: var(--ink-danger); stroke-width: 1; }
.gz-playhead { stroke: var(--ink-link); stroke-width: 2; }
@media (prefers-reduced-motion: reduce) {
  .gz-target .md-target { transition: none; }
}
</style>
