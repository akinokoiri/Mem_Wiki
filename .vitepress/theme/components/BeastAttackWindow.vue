<script setup>
// How many hits fit between two boss attacks. Vanilla timings come from the
// base game's SGwilson "attack" state (regular weapon: 13-frame state, hit on
// frame 8; walking cancels recovery but the 0.4 s min_attack_period = 12
// frames remains). Beast Form timings come from config/mem_runtime.lua and
// modules/mem_combat_sys.lua (hit on frame 3, 7-frame cooldown). Hits are
// counted when they land inside the window; the window is idealised: already
// in range, no lag.
import { ref, computed } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
const { t, isEnglish } = useWikiLocale()

const FPS = 30
const MIN = 30, MAX = 150
const PRESET = 80 // vanilla hold-F lands exactly 6 hits: Dragonfly "hit 6, walk 1"

const win = ref(PRESET)
const rows = [
  { key: 'vanilla', label: '原版近战 · 长按 F', period: 13, hit: 8 },
  { key: 'vanilla-walk', label: '原版近战 · 走 A', period: 12, hit: 8 },
  { key: 'classic', label: '兽化经典 · 长按 F', period: 12, hit: 3 },
  { key: 'modern', label: '兽化现代 · 长按 F', period: 9, hit: 3 },
  { key: 'beast-walk', label: '兽化 · 走 A', period: 7, hit: 3 },
]

const hitsIn = (row, w) => w < row.hit ? 0 : Math.floor((w - row.hit) / row.period) + 1
const base = computed(() => hitsIn(rows[0], win.value))
const view = computed(() => rows.map(row => {
  const n = hitsIn(row, win.value)
  const swings = []
  for (let k = 0; k * row.period < win.value; k++) {
    const start = k * row.period
    swings.push({ start, end: Math.min(start + row.period, win.value), at: start + row.hit, lands: start + row.hit <= win.value })
  }
  const gain = base.value ? Math.round((n / base.value - 1) * 100) : 0
  return { ...row, n, swings, gain, next: row.hit + n * row.period - win.value }
}))
const pct = f => `${(f / win.value) * 100}%`
const seconds = f => (f / FPS).toFixed(2)
const perSec = f => +(FPS / f).toFixed(2)
</script>

<template>
  <figure class="beast-window">
    <div class="beast-window-boss">
      <span class="beast-window-safe">{{ t('Boss 两次攻击之间的安全窗口') }} · <strong>{{ seconds(win) }}</strong> {{ t('秒') }}{{ isEnglish ? ` (${win} frames)` : `（${win} 帧）` }}</span>
      <span class="beast-window-danger">{{ t('Boss 攻击 · 走开') }}</span>
    </div>
    <div v-for="row in view" :key="row.key" class="beast-window-row" :class="`is-${row.key}`">
      <p class="beast-window-label">{{ t(row.label) }}<small>{{ isEnglish ? `every ${row.period} frames (${perSec(row.period)}/sec) · hits on frame ${row.hit}` : `每 ${row.period} 帧（${perSec(row.period)} 次/秒）· 第 ${row.hit} 帧命中` }}</small></p>
      <div class="beast-window-track" role="img" :aria-label="`${t(row.label)}：${row.n}`">
        <span v-for="s in row.swings" :key="s.start" class="beast-window-swing" :class="{ 'is-miss': !s.lands }" :style="{ left: pct(s.start), width: pct(s.end - s.start) }">
          <i v-if="s.lands" :style="{ left: `${((s.at - s.start) / (s.end - s.start)) * 100}%` }" />
        </span>
      </div>
      <p class="beast-window-count">
        <strong>{{ isEnglish ? `Hit ${row.n}, walk 1` : `打 ${row.n} 走 1` }}</strong>
        <span v-if="row.key !== 'vanilla'" class="beast-window-gain" :class="{ 'is-up': row.gain > 0 }" :title="t('相对「原版近战 · 长按 F」的命中次数变化')">{{ row.gain > 0 ? '+' : row.gain === 0 ? '±' : '' }}{{ row.gain }}%</span>
        <small>{{ isEnglish ? `+${row.next} frames for one more` : `再长 ${row.next} 帧多一下` }}</small>
      </p>
    </div>
    <div class="beast-window-controls">
      <label>
        <span>{{ t('拖动调整窗口长度') }}</span>
        <input v-model.number="win" type="range" :min="MIN" :max="MAX" step="1" :aria-valuetext="`${seconds(win)} ${t('秒')}`" />
      </label>
      <button type="button" :disabled="win === PRESET" @click="win = PRESET">{{ t('龙蝇：原版打 6 走 1') }}</button>
    </div>
    <figcaption>{{ t('理想情况：已站在攻击距离内、没有网络延迟，只计算落在窗口内的命中；淡色是来不及命中的那一下，右侧百分比表示相对「原版近战 · 长按 F」的命中次数变化。实战中走位、距离和延迟会让窗口变短，但对每种打法的影响相同，所以多出的刀数基本不变。原版按普通近战武器计算。') }}</figcaption>
  </figure>
</template>

<style scoped>
.ink-archive .vp-doc .beast-window { margin: 20px 0 24px; padding: 16px 18px 14px; border: 1px solid var(--ink-line); border-radius: 10px; background: var(--ink-surface); }
.beast-window-boss { display: grid; grid-template-columns: 11.5em minmax(0, 1fr) 9.5em; gap: 16px; margin-bottom: 4px; font-size: 12px; line-height: 1.5; }
.beast-window-safe { grid-column: 2; padding: 4px 8px; border-radius: 4px; color: var(--ink-tip); background: color-mix(in srgb, var(--ink-tip) 12%, transparent); text-align: center; }
.beast-window-safe strong { font-variant-numeric: tabular-nums; }
.beast-window-danger { grid-column: 3; align-self: center; justify-self: start; padding: 4px 8px; border-radius: 4px; color: var(--ink-danger); background: color-mix(in srgb, var(--ink-danger) 14%, transparent); white-space: nowrap; }
.beast-window-row { display: grid; grid-template-columns: 11.5em minmax(0, 1fr) 9.5em; align-items: center; gap: 16px; padding: 8px 0; border-top: 1px solid var(--ink-line); }
.is-vanilla, .is-vanilla-walk { --c: var(--ink-muted); }
.is-classic { --c: #b57b3d; }
.is-modern { --c: #548598; }
.is-beast-walk { --c: #a84d48; }
.ink-archive .vp-doc .beast-window-label { margin: 0; font-size: 14px; font-weight: 600; line-height: 1.4; color: var(--ink-text); }
.beast-window-label small { display: block; font-weight: 400; font-size: 12px; color: var(--ink-secondary); }
.beast-window-track { position: relative; height: 22px; border-radius: 3px; background: var(--ink-soft); }
.beast-window-swing { position: absolute; top: 3px; bottom: 3px; box-sizing: border-box; border-right: 2px solid var(--ink-surface); border-radius: 2px; background: color-mix(in srgb, var(--c) 30%, transparent); }
.beast-window-swing.is-miss { background: repeating-linear-gradient(45deg, color-mix(in srgb, var(--c) 14%, transparent) 0 4px, transparent 4px 8px); }
.beast-window-swing i { position: absolute; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px var(--ink-surface); }
.ink-archive .vp-doc .beast-window-count { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; margin: 0; font-size: 13px; }
.beast-window-count strong { font-size: 16px; color: var(--ink-text); font-variant-numeric: tabular-nums; white-space: nowrap; }
.beast-window-gain { font-weight: 700; color: var(--ink-secondary); font-variant-numeric: tabular-nums; }
.beast-window-gain.is-up { color: var(--ink-tip); }
.beast-window-count small { flex-basis: 100%; color: var(--ink-muted); font-size: 12px; }
.beast-window-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--ink-line); }
.beast-window-controls label { display: flex; flex: 1 1 260px; align-items: center; gap: 12px; color: var(--ink-secondary); font-size: 13px; }
.beast-window-controls input { flex: 1; accent-color: var(--ink-link); }
.ink-archive .vp-doc .beast-window-controls button { min-height: 36px; padding: 0 14px; border: 1px solid var(--ink-rule); border-radius: 4px; color: var(--ink-link); font-size: 13px; font-weight: 600; }
.ink-archive .vp-doc .beast-window-controls button:disabled { color: var(--ink-muted); cursor: default; }
.ink-archive .vp-doc .beast-window figcaption { margin-top: 10px; color: var(--ink-secondary); font-size: 13px; line-height: 1.6; }
@container wiki-content (max-width: 640px) {
  .beast-window-boss { grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
  .beast-window-safe { grid-column: 1; }
  .beast-window-danger { grid-column: 2; }
  .beast-window-row { grid-template-columns: minmax(0, 1fr) auto; gap: 6px 12px; }
  .beast-window-track { grid-column: 1 / -1; grid-row: 2; }
  .beast-window-count small { display: none; }
  .beast-window-controls label { flex-wrap: wrap; gap: 6px; }
  .beast-window-controls input { flex-basis: 100%; }
}
</style>
