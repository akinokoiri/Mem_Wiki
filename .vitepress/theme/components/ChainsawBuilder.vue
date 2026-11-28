<script setup>
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'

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
  const shadowLevel = (p ? 2 : 0) + (h ? 3 : 0) + (v ? 1 : 0)
  const repairBase = h ? 66 : 44
  const fuelGain = v ? 120 : 60
  const fuelCap = v ? 360 : 180
  const fuelRepair = v ? 44 : 0
  const comboType = p ? '位面伤害' : '物理伤害'

  const baseNameZh = h ? '电锯惊心' : '电锯惊魂'
  const fullNameZh = `${v ? '轰鸣驱动·' : ''}${baseNameZh}${p ? '-升格' : ''}`
  const baseNameEn = h ? 'Heartstopper' : 'Dreadsaw'
  const fullNameEn = `${v ? 'Roar-Driven ' : ''}${baseNameEn}${p ? ' - Ascended' : ''}`

  const installedZh = [p && '升格', h && '惊心', v && '轰鸣驱动'].filter(Boolean)
  const installedEn = [p && 'Ascended', h && 'Heartstopper', v && 'Roar-Driven'].filter(Boolean)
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
</script>

<template>
  <section class="chainsaw-builder" :aria-label="t('电锯 8 形态组合器')">
    <header class="cb-head">
      <div>
        <h4>{{ t('电锯 8 形态组合器') }}</h4>
        <p>{{ t('勾选已喂食的永久升级材料，查看对应形态名称、耐久上限、伤害构成与充能修补变化。') }}</p>
      </div>
      <div class="cb-presets">
        <button type="button" class="cb-preset" :class="{ 'is-active': !hasP && !hasH && !hasV }" @click="applyPreset(false, false, false)">{{ t('初始形态') }}</button>
        <button type="button" class="cb-preset" :class="{ 'is-active': !hasP && hasH && !hasV }" @click="applyPreset(false, true, false)">{{ t('仅暗影心房') }}</button>
        <button type="button" class="cb-preset" :class="{ 'is-active': hasP && hasH && hasV }" @click="applyPreset(true, true, true)">{{ t('三项全满') }}</button>
      </div>
    </header>

    <div class="cb-toggles">
      <label class="cb-toggle" :class="{ 'is-on': hasP }">
        <input v-model="hasP" type="checkbox" />
        <span class="cb-toggle-title">{{ t('被囚禁的虚影升级') }}</span>
        <span class="cb-toggle-mat">{{ t('材料：未冷却的被囚禁的虚影') }}</span>
        <span class="cb-toggle-eff">{{ t('耐久 +50 · 位面 +10 · 连击转位面 · 暗影等级 +2') }}</span>
      </label>

      <label class="cb-toggle" :class="{ 'is-on': hasH }">
        <input v-model="hasH" type="checkbox" />
        <span class="cb-toggle-title">{{ t('暗影心房升级') }}</span>
        <span class="cb-toggle-mat">{{ t('材料：暗影心房') }}</span>
        <span class="cb-toggle-eff">{{ t('耐久 +100 · 解锁刻印形态 · 修补基数 44→66 · 暗影等级 +3') }}</span>
      </label>

      <label class="cb-toggle" :class="{ 'is-on': hasV }">
        <input v-model="hasV" type="checkbox" />
        <span class="cb-toggle-title">{{ t('无主的先驱升级') }}</span>
        <span class="cb-toggle-mat">{{ t('材料：被侵蚀的虚影 或 无主的先驱') }}</span>
        <span class="cb-toggle-eff">{{ t('耐久 +50 · 26 物理转位面 · 充能翻倍并回 44 耐久 · 暗影等级 +1') }}</span>
      </label>
    </div>

    <div class="cb-result">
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
          <small>{{ t('普攻耗 2 / 砍树耗 1') }}</small>
        </div>
        <div>
          <dt>{{ t('基础伤害') }}</dt>
          <dd>{{ stats.physical }} + {{ stats.planar }}</dd>
          <small>{{ t('物理') }} {{ stats.physical }} / {{ t('位面') }} {{ stats.planar }}</small>
        </div>
        <div>
          <dt>{{ t('连击加成') }}</dt>
          <dd>+1 / {{ t('层') }}</dd>
          <small>{{ t(stats.comboType) }}</small>
        </div>
        <div>
          <dt>{{ t('暗影等级') }}</dt>
          <dd>{{ stats.shadowLevel }}</dd>
          <small v-if="stats.shadowLevel > 0">{{ t('他角手持') }} −{{ stats.otherSanityDrain }}/min ({{ t('芒伊木豁免') }})</small>
          <small v-else>{{ t('无额外理智消耗') }}</small>
        </div>
        <div>
          <dt>{{ t('纯粹恐惧充能') }}</dt>
          <dd>+{{ stats.fuelGain }}s</dd>
          <small>{{ t('上限') }} {{ stats.fuelCap }}s{{ stats.fuelRepair ? ` · ${t('回耐久')} +${stats.fuelRepair}` : '' }}</small>
        </div>
        <div>
          <dt>{{ t('噩梦燃料修补 / 刻印') }}</dt>
          <dd>+{{ stats.repairBase }}</dd>
          <small>{{ stats.unlocksMark ? t('可右键开关刻印形态') : t('未解锁刻印形态') }}</small>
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
.cb-preset {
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
.cb-preset.is-active {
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
.cb-toggle input {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 17px;
  height: 17px;
  accent-color: var(--ink-lunar);
  cursor: pointer;
}
.cb-toggle.is-on {
  border-color: var(--ink-lunar);
  background: color-mix(in srgb, var(--ink-lunar-soft) 55%, var(--ink-paper));
}
.cb-toggle-title {
  padding-right: 24px;
  font-size: 14px;
  font-weight: 700;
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
.cb-metrics dd {
  margin: 3px 0 2px;
  font-size: 18px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--ink-text);
}
.cb-metrics small {
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--ink-secondary);
}
@container wiki-content (max-width: 760px) {
  .cb-toggles,
  .cb-metrics {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
