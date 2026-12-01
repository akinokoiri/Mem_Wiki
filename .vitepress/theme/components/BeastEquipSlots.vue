<script setup>
// What Beast Form may wear, from MEM_IsWhitelisted (util/mem_util_sys.lua):
// Seal Collar now uses its dedicated collar slot (EQUIPSLOTS.MEM_COLLAR_PROTO)
// and coexists with native HEAD hats. Open-top hats and whitelisted headgear
// stay equipped in the native HEAD slot.
import { useWikiLocale } from '../../data/locale.js'
const { t } = useWikiLocale()

const slots = [
  { key: 'collar', title: '项圈专槽', ok: ['封印项圈 Lv.I / Lv.II / 封印项圈-凝神 / 恐惧具象·封印项圈'], no: ['仅接收封印项圈'] },
  { key: 'hand', title: '手部', ok: [], no: ['所有武器与工具'] },
  { key: 'body', title: '身体', ok: ['背包类', '所有护符', '雨衣', '花衬衫', '搬运中的重物'], no: ['护甲', '其他衣物'] },
  {
    key: 'head',
    title: '头部',
    ok: ['兔耳罩', '花环', '铥矿皇冠', '启迪之冠', '眼球伞', '沙漠护目镜', '时髦的护目镜', '玫瑰色眼镜', '幽魂花冠', '聪明的伪装'],
    no: ['草帽', '雨帽', '头盔', '其他帽子'],
    note: '其他不遮挡头顶的露顶发饰、花冠与皇冠同样可以佩戴；部分帽子切换为露顶皮肤后也可佩戴。',
  },
]
</script>

<template>
  <div class="beast-slots">
    <section v-for="s in slots" :key="s.key" class="beast-slot" :class="`is-${s.key}`" :aria-label="t(s.title)">
      <header>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path v-if="s.key === 'collar'" d="M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M12 18v3M9.5 21h5" />
          <path v-else-if="s.key === 'hand'" d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5v-1a1.5 1.5 0 0 1 3 0V11m0-5.5a1.5 1.5 0 0 1 3 0V12m0-3a1.5 1.5 0 0 1 3 0v5.5A6.5 6.5 0 0 1 13.5 21h-1.2a6.5 6.5 0 0 1-5-2.3L4 14.6a1.6 1.6 0 0 1 2.4-2.1L8 14" />
          <path v-else-if="s.key === 'body'" d="M9 3 4 5.5 2.5 10l3.5 1.2V21h12v-9.8l3.5-1.2L20 5.5 15 3a3 3 0 0 1-6 0Z" />
          <path v-else d="M4 17h16M6 17c0-5 2.7-9 6-9s6 4 6 9M12 8V5" />
        </svg>
        <h5>{{ t(s.title) }}</h5>
        <span class="beast-slot-badge">{{ s.key === 'collar' ? t('独立专槽') : (s.ok.length ? t('部分可用') : t('不可用')) }}</span>
      </header>
      <ul v-if="s.ok.length" class="beast-slot-ok">
        <li v-for="item in s.ok" :key="item">{{ t(item) }}</li>
      </ul>
      <p class="beast-slot-no">
        <span>{{ s.key === 'collar' ? t('说明：') : t('不能：') }}</span>{{ s.no.map(x => t(x)).join(t('、')) }}
      </p>
      <p v-if="s.note" class="beast-slot-note">{{ t(s.note) }}</p>
    </section>
  </div>
</template>

<style scoped>
.beast-slots { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 20px 0 16px; }
.beast-slot { min-width: 0; padding: 12px 14px 14px; border: 1px solid var(--ink-line); border-radius: 10px; background: var(--ink-surface); }
.beast-slot header { display: flex; align-items: center; gap: 8px; padding-bottom: 10px; border-bottom: 1px solid var(--ink-line); }
.beast-slot svg { flex: 0 0 auto; fill: none; stroke: var(--ink-stroke); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.ink-archive .vp-doc .beast-slot h5 { margin: 0; padding: 0; border: 0; font-size: 15px; font-weight: 700; color: var(--ink-text); }
.beast-slot-badge { margin-left: auto; padding: 1px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; white-space: nowrap; color: var(--ink-tip); background: color-mix(in srgb, var(--ink-tip) 12%, transparent); }
.is-collar .beast-slot-badge { color: var(--ink-lunar); background: var(--ink-lunar-soft); }
.is-hand .beast-slot-badge { color: var(--ink-danger); background: color-mix(in srgb, var(--ink-danger) 12%, transparent); }
.ink-archive .vp-doc .beast-slot-ok { display: flex; flex-wrap: wrap; gap: 6px; margin: 12px 0 0; padding: 0; list-style: none; }
.ink-archive .vp-doc .beast-slot-ok li { margin: 0; padding: 3px 9px; border: 1px solid color-mix(in srgb, var(--ink-tip) 35%, var(--ink-line)); border-radius: 6px; background: color-mix(in srgb, var(--ink-tip) 7%, var(--ink-surface)); font-size: 13px; line-height: 1.5; color: var(--ink-text); }
.ink-archive .vp-doc .beast-slot-no { margin: 12px 0 0; color: var(--ink-secondary); font-size: 13px; line-height: 1.6; }
.ink-archive .vp-doc .beast-slot-note { margin: 6px 0 0; color: var(--ink-secondary); font-size: 12.5px; line-height: 1.6; }
.beast-slot-no span { margin-right: 4px; color: var(--ink-danger); font-weight: 600; }
.is-collar .beast-slot-no span { color: var(--ink-lunar); }
@container wiki-content (max-width: 680px) {
  .beast-slots { grid-template-columns: minmax(0, 1fr); }
}
</style>
