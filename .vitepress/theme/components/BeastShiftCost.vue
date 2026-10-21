<script setup>
// What entering and leaving Beast Form costs, from MEM_BeastModeOn/Off
// (util/mem_util_sys.lua): both take MEM_BEAST_PENALTY (default 0.2) of the
// stat's maximum; the Sanity cost on leaving is reduced by the collar's
// suppress_beast_sanity_penalty (prefabs/mem_gear.lua).
import { withBase } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
const { t, isEnglish, localizeLink } = useWikiLocale()

const PENALTY = 20
const collars = [
  { name: '无项圈或 Lv1', en: 'None / Lv1', icon: '/icons/icon_mem_xq.webp', cut: 0 },
  { name: 'Lv2', en: 'Lv2', icon: '/icons/icon_mem_xq_lv2.webp', cut: 50 },
  { name: 'Lv3', en: 'Lv3', icon: '/icons/icon_mem_xq_lv3.webp', cut: 50 },
  { name: '暗项圈', en: 'Lv4 Shadow', icon: '/icons/icon_mem_xq_lv4_an.webp', cut: 50 },
  { name: '月项圈', en: 'Lv4 Lunar', icon: '/icons/icon_mem_xq_lv4_yue.webp', cut: 100 },
].map(c => ({ ...c, cost: PENALTY * (100 - c.cut) / 100 }))
</script>

<template>
  <div class="beast-shift">
    <div class="beast-shift-card">
      <p class="beast-shift-kicker">{{ t('进入兽化') }}</p>
      <p class="beast-shift-cost"><img :src="withBase('/icons/icon_hunger.webp')" alt="" width="30" height="30" />−{{ PENALTY }}%</p>
      <p class="beast-shift-note">{{ t('饱食度上限的 20%，立即扣除') }}</p>
    </div>
    <div class="beast-shift-arrow" aria-hidden="true">⇄</div>
    <div class="beast-shift-card">
      <p class="beast-shift-kicker">{{ t('退出兽化') }}</p>
      <p class="beast-shift-cost"><img :src="withBase('/icons/icon_sanity.webp')" alt="" width="30" height="30" />−{{ PENALTY }}%</p>
      <p class="beast-shift-note">{{ t('理智值上限的 20%，佩戴的项圈可以减免') }}</p>
      <ul class="beast-collars" :aria-label="t('不同项圈下退出兽化的理智损耗')">
        <li v-for="c in collars" :key="c.name">
          <img :src="withBase(c.icon)" alt="" width="26" height="26" />
          <span class="beast-collar-name">{{ isEnglish ? c.en : t(c.name) }}</span>
          <span class="beast-collar-bar" aria-hidden="true"><i :style="{ width: `${c.cost / PENALTY * 100}%` }" /></span>
          <strong>{{ c.cost ? `−${c.cost}%` : t('免除') }}</strong>
        </li>
      </ul>
    </div>
    <p class="beast-shift-foot">{{ t('分头行动时，身体戴着的项圈同样有效。扣除比例默认 20%，可在') }}{{ isEnglish ? ' ' : '' }}<a :href="withBase(localizeLink('/mechanics/settings.html'))">{{ t('模组设置') }}</a>{{ t('中调整，难度预设为 0%～30%。') }}</p>
  </div>
</template>

<style scoped>
.beast-shift { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1.5fr); align-items: start; gap: 12px; margin: 20px 0 28px; }
.beast-shift-card { min-width: 0; padding: 14px 16px; border: 1px solid var(--ink-line); border-radius: 10px; background: var(--ink-surface); }
.beast-shift-arrow { align-self: center; color: var(--ink-muted); font-size: 22px; }
.ink-archive .vp-doc .beast-shift p { margin: 0; }
.ink-archive .vp-doc .beast-shift-kicker { color: var(--ink-secondary); font-size: 13px; font-weight: 650; letter-spacing: .06em; }
.ink-archive .vp-doc .beast-shift-cost { display: flex; align-items: center; gap: 10px; margin-top: 8px; color: var(--ink-text); font-size: 30px; line-height: 1.1; font-weight: 750; font-variant-numeric: tabular-nums; }
.beast-shift-cost img { width: 30px; height: 30px; object-fit: contain; }
.ink-archive .vp-doc .beast-shift-note { margin-top: 6px; color: var(--ink-secondary); font-size: 13px; line-height: 1.6; }
.ink-archive .vp-doc .beast-collars { display: grid; gap: 6px; margin: 12px 0 0; padding: 10px 0 0; border-top: 1px solid var(--ink-line); list-style: none; }
.ink-archive .vp-doc .beast-collars li { display: grid; grid-template-columns: 26px 6.5em minmax(40px, 1fr) 3.4em; align-items: center; gap: 10px; margin: 0; font-size: 13px; }
.beast-collars img { width: 26px; height: 26px; object-fit: contain; }
.beast-collar-name { color: var(--ink-secondary); white-space: nowrap; }
.beast-collar-bar { height: 8px; border-radius: 4px; background: var(--ink-soft); overflow: hidden; }
.beast-collar-bar i { display: block; height: 100%; border-radius: 4px; background: #b39a42; }
.beast-collars strong { text-align: right; font-variant-numeric: tabular-nums; color: var(--ink-text); }
.ink-archive .vp-doc .beast-shift-foot { grid-column: 1 / -1; color: var(--ink-secondary); font-size: 13px; line-height: 1.6; }
@container wiki-content (max-width: 640px) {
  .beast-shift { grid-template-columns: minmax(0, 1fr); }
  .beast-shift-arrow { display: none; }
}
</style>
