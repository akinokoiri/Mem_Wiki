<script setup>
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
import LiveStatus from './LiveStatus.vue'
import ToggleButtonGroup from './ToggleButtonGroup.vue'

const { isEnglish, t } = useWikiLocale()

// 3 permanent upgrade modules: P (Pioneer / Imprisoned Gestalt), H (Heartstopper / Shadow Atrium), V (Roaring / Void)
const hasP = ref(false)
const hasH = ref(false)
const hasV = ref(false)

const stats = computed(() => {
  const p = hasP.value
  const h = hasH.value
  const v = hasV.value

  const maxDurability = 200 + (p ? 50 : 0) + (h ? 100 : 0) + (v ? 50 : 0)
  const physical = 49 - (v ? 26 : 0)
  const planar = (p ? 10 : 0) + (v ? 26 : 0)
  const shadowLevel = 1 + (h ? 2 : 0) + (v ? 2 : 0)
  const repairBase = h ? 66 : 44
  const fuelGain = v ? 120 : 60
  const fuelCap = v ? 360 : 180
  const fuelRepair = v ? 44 : 0
  const comboType = p ? '位面伤害' : '物理伤害'

  const baseNameZh = h ? '电锯惊心' : '电锯惊魂'
  const fullNameZh = `${v ? '轰鸣驱动·' : ''}${baseNameZh}${p ? '-升格' : ''}`
  const baseNameEn = h ? 'Heartstopper' : 'Dreadsaw'
  const fullNameEn = `${v ? 'Roar-Driven ' : ''}${baseNameEn}${p ? ' - Ascended' : ''}`

  const installedZh = [p && '升格', h && '暗影心房', v && '轰鸣驱动'].filter(Boolean)
  const installedEn = [p && 'Ascended', h && 'Shadow Atrium', v && 'Roar-Driven'].filter(Boolean)
  const moduleSummary = isEnglish.value
    ? (installedEn.length ? installedEn.join(' + ') : 'Base Form')
    : (installedZh.length ? installedZh.join(' + ') : '初始形态')

  const formKey = `${v ? '1' : '0'}${h ? '1' : '0'}${p ? '1' : '0'}`

  return {
    formKey,
    iconSrc: withBase(`/icons/dj/${formKey}.webp`),
    moduleSummary,
    name: isEnglish.value ? fullNameEn : fullNameZh,
    maxDurability,
    physical,
    planar,
    totalDamage: physical + planar,
    shadowLevel,
    otherSanityDrain: shadowLevel * 3,
    repairBase,
    fuelGain,
    fuelCap,
    fuelRepair,
    comboType,
    unlocksMark: h,
  }
})

const applyPreset = (p, h, v) => {
  hasP.value = p
  hasH.value = h
  hasV.value = v
}

const presetItems = computed(() => [
  { key: 'base', value: 'base', label: t('初始形态'), pressed: !hasP.value && !hasH.value && !hasV.value, flags: [false, false, false] },
  { key: 'heart', value: 'heart', label: t('仅暗影心房'), pressed: !hasP.value && hasH.value && !hasV.value, flags: [false, true, false] },
  { key: 'all', value: 'all', label: t('三项全满'), pressed: hasP.value && hasH.value && hasV.value, flags: [true, true, true] },
])

const onSelectPreset = (item) => applyPreset(...item.flags)

const resultAnnouncement = computed(() => `${stats.value.name} (${stats.value.moduleSummary})`)
</script>

<template>
  <section class="chainsaw-builder" :aria-label="t('电锯 8 形态组合器')">
    <header class="cb-head">
      <div>
        <h4>{{ t('电锯 8 形态组合器') }}</h4>
        <p>{{ t('勾选已给予的永久升级材料，查看对应形态名称、耐久上限、伤害构成与充能修补变化。') }}</p>
      </div>
      <ToggleButtonGroup
        class="cb-presets"
        :items="presetItems"
        :label="isEnglish ? 'Form presets' : '常用形态预设'"
        button-class="cb-preset"
        @select="onSelectPreset"
      />
    </header>

    <div class="cb-toggles">
      <label class="cb-toggle" :class="{ 'is-on': hasP }">
        <span class="cb-toggle-head">
          <span class="cb-mat-icons" aria-hidden="true">
            <span class="cb-mat-badge"><img class="cb-mat-icon" :src="withBase('/icons/icon_mem_qjdxy.webp')" alt="" width="28" height="28" /></span>
          </span>
          <span class="cb-toggle-title">{{ t('被囚禁的虚影升级') }}</span>
          <input v-model="hasP" type="checkbox" />
        </span>
        <span class="cb-toggle-mat">{{ t('材料：未处于冷却的被囚禁的虚影') }}</span>
        <span class="cb-toggle-eff">{{ t('耐久 +50 · 位面伤害 +10 · 连击与刻印引爆转位面') }}</span>
      </label>

      <label class="cb-toggle" :class="{ 'is-on': hasH }">
        <span class="cb-toggle-head">
          <span class="cb-mat-icons" aria-hidden="true">
            <span class="cb-mat-badge"><img class="cb-mat-icon" :src="withBase('/icons/icon_shadow_heart.webp')" alt="" width="28" height="28" /></span>
          </span>
          <span class="cb-toggle-title">{{ t('暗影心房升级') }}</span>
          <input v-model="hasH" type="checkbox" />
        </span>
        <span class="cb-toggle-mat">{{ t('材料：暗影心房') }}</span>
        <span class="cb-toggle-eff">{{ t('耐久 +100 · 解锁刻印形态 · 噩梦燃料修补 44→66 · 暗影等级 +2') }}</span>
      </label>

      <label class="cb-toggle" :class="{ 'is-on': hasV }">
        <span class="cb-toggle-head">
          <span class="cb-mat-icons is-pair" aria-hidden="true">
            <span class="cb-mat-badge"><img class="cb-mat-icon" :src="withBase('/icons/icon_mem_herald.webp')" alt="" width="24" height="24" /></span>
            <span class="cb-mat-or">/</span>
            <span class="cb-mat-badge"><img class="cb-mat-icon" :src="withBase('/icons/icon_mem_shadow_gestalt.webp')" alt="" width="24" height="24" /></span>
          </span>
          <span class="cb-toggle-title">{{ t('无主的先驱升级') }}</span>
          <input v-model="hasV" type="checkbox" />
        </span>
        <span class="cb-toggle-mat">{{ t('材料：无主的先驱（兼容旧版被侵蚀的虚影）') }}</span>
        <span class="cb-toggle-eff">{{ t('耐久 +50 · 26 物理转位面 · 纯粹恐惧充能翻倍并回 44 耐久 · 暗影等级 +2') }}</span>
      </label>
    </div>

    <div class="cb-result">
      <LiveStatus visually-hidden :message="resultAnnouncement" :debounce="150" />
      <div class="cb-result-title">
        <div class="cb-result-heading">
          <img class="cb-form-icon" :src="stats.iconSrc" :alt="stats.name" width="44" height="44" />
          <strong>{{ stats.name }}</strong>
        </div>
        <span class="cb-code">{{ stats.moduleSummary }}</span>
      </div>

      <dl class="cb-metrics">
        <div>
          <dt>{{ t('耐久上限') }}</dt>
          <dd>{{ stats.maxDurability }}</dd>
          <dd class="metric-note">{{ t('普攻耗 2 / 砍树耗 1') }}</dd>
        </div>
        <div>
          <dt>{{ t('基础伤害') }}</dt>
          <dd>{{ stats.physical }} + {{ stats.planar }}</dd>
          <dd class="metric-note">{{ t('物理') }} {{ stats.physical }} / {{ t('位面') }} {{ stats.planar }}</dd>
        </div>
        <div>
          <dt>{{ t('连击加成') }}</dt>
          <dd>+1 / {{ t('层') }}</dd>
          <dd class="metric-note">{{ t(stats.comboType) }}</dd>
        </div>
        <div>
          <dt>{{ t('暗影等级') }}</dt>
          <dd>{{ stats.shadowLevel }}</dd>
          <dd class="metric-note">{{ isEnglish ? 'Sanity drain for other wearers:' : '其他角色装备时，理智每分钟流失' }} <strong>{{ stats.otherSanityDrain }}</strong>{{ isEnglish ? '/min' : ' 点' }} ({{ t('芒伊木豁免') }})</dd>
        </div>
        <div>
          <dt>{{ t('纯粹恐惧充能') }}</dt>
          <dd>+{{ stats.fuelGain }}s</dd>
          <dd class="metric-note">{{ t('上限') }} {{ stats.fuelCap }}s{{ stats.fuelRepair ? ` · ${t('回耐久')} +${stats.fuelRepair}` : '' }}</dd>
        </div>
        <div>
          <dt>{{ t('噩梦燃料修补') }}</dt>
          <dd>+{{ stats.repairBase }}</dd>
          <dd class="metric-note">{{ stats.unlocksMark ? t(hasP ? '右键开关刻印形态（引爆转位面）' : '右键开关刻印形态') : t('未解锁刻印形态') }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.chainsaw-builder {
  margin: 20px 0 28px;
  padding: 18px 20px;
  border: 1px solid var(--ink-rule);
  border-radius: 8px;
  background: var(--ink-surface);
}
.cb-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
.ink-archive .vp-doc .cb-head h4 {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
}
.ink-archive .vp-doc .cb-head p {
  margin: 4px 0 0;
  font-size: 13.5px;
  color: var(--ink-secondary);
}
.cb-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.cb-presets :deep(.cb-preset) {
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--ink-line);
  border-radius: 999px;
  background: var(--ink-paper);
  color: var(--ink-secondary);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.cb-presets :deep(.cb-preset.is-active) {
  border-color: var(--ink-lunar);
  background: var(--ink-lunar);
  color: var(--ink-on-accent);
}
.cb-toggles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}
.cb-toggle {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border: 1.5px solid var(--ink-line);
  border-radius: 7px;
  background: var(--ink-paper);
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease;
}
.cb-toggle-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}
.cb-mat-icons {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.cb-mat-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 3px;
  box-sizing: border-box;
  border-radius: 6px;
  border: 1px solid var(--ink-line);
  background: var(--ink-surface);
  transition: border-color 140ms ease, background-color 140ms ease;
}
.cb-mat-icons.is-pair .cb-mat-badge {
  width: 30px;
  height: 30px;
  padding: 2px;
}
.cb-mat-icon {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.cb-mat-or {
  font-size: 11px;
  font-weight: 700;
  color: var(--ink-muted);
  user-select: none;
}
.cb-toggle input {
  width: 17px;
  height: 17px;
  margin: 0 0 0 auto;
  flex-shrink: 0;
  accent-color: var(--ink-lunar);
  cursor: pointer;
}
.cb-toggle.is-on {
  border-color: var(--ink-lunar);
  background: color-mix(in srgb, var(--ink-lunar-soft) 55%, var(--ink-paper));
}
.cb-toggle.is-on .cb-mat-badge {
  border-color: color-mix(in srgb, var(--ink-lunar) 48%, var(--ink-line));
}
:global(.dark) .cb-mat-badge {
  background: color-mix(in srgb, var(--ink-text) 16%, var(--ink-surface));
  border-color: color-mix(in srgb, var(--ink-text) 20%, var(--ink-line));
}
:global(.dark) .cb-mat-icon {
  filter: drop-shadow(0 0 1.5px rgb(245 242 234 / .95)) drop-shadow(0 0 3px rgb(245 242 234 / .5));
}
.cb-toggle-title {
  min-width: 0;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--ink-text);
}
.cb-toggle-mat {
  font-size: 12.5px;
  color: var(--ink-lunar);
  font-weight: 600;
}
.cb-toggle-eff {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-secondary);
}
.cb-result {
  padding: 14px 16px;
  border: 1px solid var(--ink-line);
  border-radius: 7px;
  background: var(--ink-paper);
}
.cb-result-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 10px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--ink-line);
}
.cb-result-heading {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cb-form-icon {
  width: 44px;
  height: 44px;
  object-fit: contain;
  flex-shrink: 0;
  border-radius: 6px;
  background: var(--ink-surface);
  border: 1px solid var(--ink-line);
  padding: 2px;
}
.cb-result-title strong {
  font-size: 18px;
  color: var(--ink-text);
}
.cb-code {
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--ink-soft);
  color: var(--ink-secondary);
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.cb-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
}
.cb-metrics > div {
  padding: 9px 11px;
  border: 1px solid var(--ink-line);
  border-radius: 5px;
  background: var(--ink-surface);
}
.cb-metrics dt {
  font-size: 12px;
  color: var(--ink-muted);
}
.cb-metrics dd:not(.metric-note) {
  margin: 3px 0 2px;
  font-size: 18px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--ink-text);
}
.cb-metrics dd.metric-note {
  margin: 0;
  font-size: 11.5px;
  font-weight: 400;
  line-height: 1.45;
  color: var(--ink-secondary);
}
@container wiki-content (max-width: 760px) {
  .cb-toggles {
    grid-template-columns: minmax(0, 1fr);
  }
  .cb-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
}
@container wiki-content (max-width: 640px) {
  .chainsaw-builder {
    padding: 14px 12px;
  }
  .cb-result {
    padding: 12px 0 0;
    border: 0;
    border-top: 1px solid var(--ink-line);
    border-radius: 0;
    background: transparent;
  }
  .cb-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .cb-metrics > div {
    padding: 8px 9px;
    background: var(--ink-paper);
  }
  .cb-metrics dd:not(.metric-note) {
    font-size: 16px;
  }
  .cb-metrics dd.metric-note {
    font-size: 11px;
  }
}
@media (max-width: 640px) {
  .chainsaw-builder {
    padding: 14px 12px;
  }
  .cb-result {
    padding: 12px 0 0;
    border: 0;
    border-top: 1px solid var(--ink-line);
    border-radius: 0;
    background: transparent;
  }
  .cb-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .cb-metrics > div {
    padding: 8px 9px;
    background: var(--ink-paper);
  }
  .cb-metrics dd:not(.metric-note) {
    font-size: 16px;
  }
  .cb-metrics dd.metric-note {
    font-size: 11px;
  }
}
</style>
