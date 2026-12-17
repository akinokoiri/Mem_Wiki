<script setup>
// Unarmed Beast Form attack rates by combat mode, from config/mem_runtime.lua
// (BEAST_HOLD_FRAMES, BEAST_CLONE_ATTACK_FRAMES, BEAST_ATTACK_RANGE) and the
// fixed 7-frame cooldown in modules/mem_combat_sys.lua. Rates assume 30 fps.
import { useWikiLocale } from '../../data/locale.js'
const { t } = useWikiLocale()

const MAX = 4.5
const modes = [
  { key: 'classic', label: '经典（默认）', range: '2.5' },
  { key: 'modern', label: '现代', range: '2' },
]
const rows = [
  { label: '玩家长按 F', frames: { classic: 12, modern: 9 } },
  { label: '分头行动时身体自动攻击', frames: { classic: 8, modern: 12 } },
  { label: '玩家走 A 取消后摇（极限）', frames: { classic: 7, modern: 7 } },
]
const rate = f => 30 / f
const fmt = f => (Number.isInteger(rate(f)) ? rate(f) : (Math.round(rate(f) * 100) / 100)).toString()
</script>

<template>
  <figure class="beast-rhythm">
    <div class="beast-rhythm-legend">
      <span v-for="m in modes" :key="m.key" :class="`is-${m.key}`"><i aria-hidden="true" />{{ t(m.label) }} · {{ t('攻击距离') }} {{ m.range }} {{ t('码') }}</span>
    </div>
    <div v-for="row in rows" :key="row.label" class="beast-rhythm-row">
      <p class="beast-rhythm-label">{{ t(row.label) }}</p>
      <div class="beast-rhythm-bars">
        <div v-for="m in modes" :key="m.key" class="beast-rhythm-bar" :class="`is-${m.key}`">
          <span class="beast-rhythm-fill" :style="{ '--r': rate(row.frames[m.key]) / MAX }" />
          <span class="beast-rhythm-value"><strong>{{ fmt(row.frames[m.key]) }}</strong> {{ t('次/秒') }} · {{ t('每') }} {{ row.frames[m.key] }} {{ t('帧') }}</span>
        </div>
      </div>
    </div>
    <figcaption>{{ t('按每秒 30 帧换算的理论频率。') }}</figcaption>
  </figure>
</template>

<style scoped>
.ink-archive .vp-doc .beast-rhythm { margin: 20px 0 24px; padding: 16px 18px 14px; border: 1px solid var(--ink-line); border-radius: 10px; background: var(--ink-surface); }
.beast-rhythm-legend { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-bottom: 12px; color: var(--ink-secondary); font-size: 13px; }
.beast-rhythm-legend span { display: inline-flex; align-items: center; gap: 7px; }
.beast-rhythm-legend i { width: 14px; height: 10px; border-radius: 2px; }
.is-classic { --bar: #b57b3d; }
.is-modern { --bar: #548598; }
.beast-rhythm-legend i { background: var(--bar); }
.beast-rhythm-row { display: grid; grid-template-columns: 11em minmax(0, 1fr); align-items: center; gap: 6px 16px; padding: 10px 0; border-top: 1px solid var(--ink-line); }
.ink-archive .vp-doc .beast-rhythm-label { margin: 0; color: var(--ink-text); font-size: 14px; font-weight: 600; line-height: 1.5; }
.beast-rhythm-bars { display: grid; gap: 5px; }
.beast-rhythm-bar { position: relative; display: flex; align-items: center; min-height: 22px; }
.beast-rhythm-fill { display: block; flex: 0 0 auto; width: calc((100% - 10.5em) * var(--r)); height: 14px; border-radius: 3px; background: var(--bar); opacity: .85; }
.beast-rhythm-value { flex: 0 0 auto; margin-left: 10px; color: var(--ink-secondary); font-size: 13px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.beast-rhythm-value strong { color: var(--ink-text); font-size: 15px; }
.ink-archive .vp-doc .beast-rhythm figcaption { margin-top: 8px; color: var(--ink-secondary); font-size: 13px; line-height: 1.6; }
@container wiki-content (max-width: 640px) {
  .beast-rhythm-row { grid-template-columns: minmax(0, 1fr); }
  .beast-rhythm-value { font-size: 12px; }
}
</style>
