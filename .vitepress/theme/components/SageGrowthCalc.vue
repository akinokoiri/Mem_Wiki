<script setup>
import { computed, ref } from 'vue'
import { useWikiLocale } from '../../data/locale.js'

const { t } = useWikiLocale()

// Formula-transparent growth & health-prep calculator for Sage's Masque (mem_sage_tactics).
// Verified against mods/mem_plus/scripts/util/mem_sage_rules.lua:
// EffectiveGrowth = baseGrowth * TACTICS_GROWTH_MULT + (corrupted king_cane ? 3 : 0)
// InitialBounces = (Mastery II ? 20 : 10) + (any usable king_cane ? 5 : 0)
// SHADOW_PET_CD scales all 7 commands + 40s recall CD, NOT prep time/HP or 29s Long Think.
const growth = ref(18)
const caneMode = ref('none') // 'none' | 'normal' | 'corrupted'
const growthMult = ref(1)
const cdScale = ref(1)
const hpPercent = ref(100)
const hasMastery2 = ref(true)

const growthMultSteps = [0.5, 0.75, 1, 1.5, 2, 3]
const cdScaleSteps = [0.25, 0.5, 0.75, 1, 1.5, 2]

const fmtNum = (value, digits = 2) => Number(value.toFixed(digits)).toString()

const stats = computed(() => {
  const baseGrowth = Math.max(0, Math.round(Number(growth.value) || 0))
  const mult = Math.max(0, Number(growthMult.value) || 0)
  const scale = Math.max(0.001, Number(cdScale.value) || 1)
  const hasCane = caneMode.value !== 'none'
  const isCorruptedCane = caneMode.value === 'corrupted'
  const bonus = isCorruptedCane ? 3 : 0
  const scaledBase = baseGrowth * mult
  const effective = scaledBase + bonus
  const capacity = 1 + Math.floor(effective / 4)
  const visualCapacity = Math.min(9, capacity)
  const cdr = Math.min(0.4, 0.02 * effective)
  const cdrPct = Math.round(cdr * 1000) / 10
  const cdMult = Math.round((1 - cdr) * 1000) / 1000
  const planarUnlocked = effective >= 20
  const overflowMult = 1 + Math.max(0, 0.02 * effective - 0.4) * 8
  const overflowPct = Math.round((overflowMult - 1) * 1000) / 10

  const ratio = Math.max(0.25, Math.min(1, (Number(hpPercent.value) || 100) / 100))
  const prepTime = Math.round(3.0 * ratio * 100) / 100
  const prepHp = Math.round(10.0 * ratio * 100) / 100
  const sacrificeBlock = hpPercent.value <= 25 ? 40 : 20

  const baseBounces = (hasMastery2.value ? 20 : 10) + (hasCane ? 5 : 0)

  const roundCd = v => Math.round(v * 10) / 10

  return {
    baseGrowth,
    scaledBase,
    mult,
    scale,
    hasCane,
    isCorruptedCane,
    effective,
    capacity,
    visualCapacity,
    cdrPct,
    cdMult,
    planarUnlocked,
    overflowMult: Math.round(overflowMult * 1000) / 1000,
    overflowPct,
    ratio: Math.round(ratio * 100) / 100,
    prepTime,
    prepHp,
    sacrificeBlock,
    baseBounces,
    initiativeCd: roundCd(15 * (1 - cdr) * scale),
    fallbackCd: roundCd(10 * (1 - cdr) * scale),
    transposeCd: roundCd(10 * (1 - cdr) * scale),
    markBetaCd: roundCd(3 * scale),
    strikeCd: roundCd(10 * scale),
    longthinkCd: roundCd(30 * scale),
    summonCd: roundCd(40 * scale),
  }
})

const presets = computed(() => [
  { label: growthMult.value === 1 ? '0 种（起步）' : '0 种', value: 0 },
  { label: '12 种', value: 12 },
  { label: growthMult.value === 1 ? '20 种（转为位面）' : '20 种', value: 20 },
  { label: growthMult.value === 1 ? '26 种（溢出增伤）' : '26 种', value: 26 },
])
</script>

<template>
  <section class="beacon-calc" aria-labelledby="sage-calc-heading">
    <div class="bc-head">
      <div>
        <h3 id="sage-calc-heading">{{ t('魂魄棋手复生种类成长与鬼火制造试算') }}</h3>
        <p class="bc-desc">
          {{ t('按累计击杀的不重复月亮变异生物、面具生物、替身生物与友善随从种数，结合国王魔杖状态、成长速率与技能冷却倍率实时推算。') }}
        </p>
      </div>
      <div class="bc-presets" style="margin-top: 0;">
        <label class="bc-channel-toggle">
          <span>{{ t('国王魔杖') }}</span>
          <select v-model="caneMode" class="bc-select" :aria-label="t('国王魔杖状态')">
            <option value="none">{{ t('未手持') }}</option>
            <option value="normal">{{ t('普通（+5 弹射）') }}</option>
            <option value="corrupted">{{ t('满腐化（+5 弹射 / +3 复生种类）') }}</option>
          </select>
        </label>
        <label class="bc-channel-toggle">
          <input v-model="hasMastery2" type="checkbox" />
          <span>{{ t('灵魂实体专精二级') }}</span>
        </label>
      </div>
    </div>

    <div class="bc-config-row">
      <label class="bc-channel-toggle">
        <span>{{ t('随从战术：成长速率') }}</span>
        <select v-model.number="growthMult" class="bc-select" :aria-label="t('随从战术：成长速率')">
          <option v-for="step in growthMultSteps" :key="step" :value="step">×{{ step }}</option>
        </select>
      </label>
      <label class="bc-channel-toggle">
        <span>{{ t('友善的荒尹沐：技能冷却') }}</span>
        <select v-model.number="cdScale" class="bc-select" :aria-label="t('友善的荒尹沐：技能冷却')">
          <option v-for="step in cdScaleSteps" :key="step" :value="step">×{{ step }}</option>
        </select>
      </label>
    </div>

    <div class="bc-slider-box">
      <div class="bc-slider-top">
        <label for="sage-growth-slider" class="bc-slider-label">
          {{ t('面板复生种类') }} <strong>{{ fmtNum(stats.effective) }}</strong>
          <small v-if="stats.mult !== 1 || stats.isCorruptedCane" style="margin-left: 6px; opacity: 0.78;">
            ({{ stats.baseGrowth }}<template v-if="stats.mult !== 1"> × {{ stats.mult }}</template><template v-if="stats.isCorruptedCane"> + 3</template>)
          </small>
        </label>
        <span class="bc-stage-pill" :class="stats.effective > 20 ? 'is-s3' : stats.planarUnlocked ? 'is-s2' : 'is-s1'">
          {{ stats.effective > 20 ? t('位面伤害 · 溢出 8 倍转直击增伤') : stats.planarUnlocked ? t('满冷却缩减 · 转为位面伤害') : t('累积冷却缩减（上限 40%）') }}
        </span>
      </div>

      <div class="bc-track-wrap">
        <div class="bc-track-segments" style="grid-template-columns: 5fr 3fr;" aria-hidden="true">
          <span class="bc-seg-1"></span>
          <span class="bc-seg-3"></span>
        </div>
        <input
          id="sage-growth-slider"
          v-model.number="growth"
          type="range"
          min="0"
          max="32"
          step="1"
          class="bc-range"
        />
        <div class="bc-ticks" aria-hidden="true">
          <span>0</span>
          <span>12</span>
          <span>20</span>
          <span>32</span>
        </div>
      </div>

      <div class="bc-presets" role="group" :aria-label="t('常用复生种类预设')">
        <button
          v-for="p in presets"
          :key="p.value"
          type="button"
          class="bc-preset"
          :class="{ 'is-active': growth === p.value }"
          @click="growth = p.value"
        >
          {{ t(p.label) }}
        </button>
      </div>
    </div>

    <div class="bc-slider-box">
      <div class="bc-slider-top">
        <label for="sage-hp-slider" class="bc-slider-label">
          {{ t('荒尹沐当前生命比例') }} <strong>{{ hpPercent }}%</strong>
        </label>
        <span class="bc-stage-pill" :class="hpPercent <= 25 ? 'is-s3' : 'is-s1'">
          {{ hpPercent <= 25 ? t('残血极限：造火最快最省 · 弃子格挡翻倍') : t('常规造火区间') }}
        </span>
      </div>
      <input
        id="sage-hp-slider"
        v-model.number="hpPercent"
        type="range"
        min="10"
        max="100"
        step="5"
        class="bc-range"
      />
      <div class="bc-ticks" aria-hidden="true">
        <span>10%</span>
        <span>25%</span>
        <span>50%</span>
        <span>75%</span>
        <span>100%</span>
      </div>
    </div>

    <dl class="bc-metrics">
      <div :class="{ 'is-active': stats.effective <= 0 }">
        <dt>{{ t('鬼火库存上限') }}</dt>
        <dd>{{ stats.capacity }} <small v-if="stats.capacity > 9">({{ t('视觉槽') }} 9)</small></dd>
        <small>{{ t('基础 1 + 每满 4 种 +1') }} · {{ t('初始弹射') }} {{ stats.baseBounces }}</small>
      </div>
      <div :class="{ 'is-active': stats.effective > 0 && stats.effective <= 20 }">
        <dt>{{ t('棋局冷却缩减') }}</dt>
        <dd>{{ stats.cdrPct <= 0 ? '0%' : `−${stats.cdrPct}%` }}</dd>
        <small>{{ stats.planarUnlocked ? t('已转为位面伤害') : t('未满 20：物理伤害') }}</small>
      </div>
      <div :class="{ 'is-active': stats.effective > 20 }">
        <dt>{{ t('鬼火直击倍率') }}</dt>
        <dd>{{ stats.overflowMult.toFixed(2) }}×</dd>
        <small>{{ stats.overflowPct > 0 ? `+${stats.overflowPct}%` : t('超过 20 后每多 1 点 +16%') }}</small>
      </div>
    </dl>

    <div class="bc-panels">
      <div class="bc-panel">
        <h4>{{ t('有效指令与重召冷却') }}</h4>
        <ul class="bc-cd-list">
          <li>
            <span>{{ t('争先') }}</span>
            <span><strong>{{ stats.initiativeCd }}s</strong> <small>/ 15s</small></span>
            <span>{{ t('最多补至') }} {{ stats.capacity + 1 }}</span>
          </li>
          <li>
            <span>{{ t('回防') }}</span>
            <span><strong>{{ stats.fallbackCd }}s</strong> <small>/ 10s</small></span>
            <span>{{ t('棋阵巡回鬼火 −1 弹射（不含冲锋/返程）') }}</span>
          </li>
          <li>
            <span>{{ t('易位') }}</span>
            <span><strong>{{ stats.transposeCd }}s</strong> <small>/ 10s</small></span>
            <span>{{ t('全程无敌（约 0.9s）') }}</span>
          </li>
          <li>
            <span>{{ t('升变：刻印 / 弃子') }}</span>
            <span><strong>{{ stats.markBetaCd }}s</strong> <small>/ 3s</small></span>
            <span>{{ t('仅随技能冷却倍率缩放') }}</span>
          </li>
          <li>
            <span>{{ t('将军 / 长考 / 重召') }}</span>
            <span><strong>{{ stats.strikeCd }}s / {{ stats.longthinkCd }}s / {{ stats.summonCd }}s</strong></span>
            <span>{{ t('长考固定 29s') }}</span>
          </li>
        </ul>
      </div>

      <div class="bc-panel">
        <h4>{{ t('鬼火制造与弃子格挡（轮盘显示为整备）') }}</h4>
        <ul class="bc-cd-list">
          <li>
            <span>{{ t('单颗制造耗时') }}</span>
            <span><strong>{{ stats.prepTime }}s</strong> <small>/ 3.0s</small></span>
            <span>{{ t('最快 0.75s（不受技能冷却倍率影响）') }}</span>
          </li>
          <li>
            <span>{{ t('单颗制造耗血') }}</span>
            <span><strong>{{ stats.prepHp }} HP</strong> <small>/ 10 HP</small></span>
            <span>{{ t('最低 2.5 HP') }}</span>
          </li>
          <li>
            <span>{{ t('弃子单颗格挡') }}</span>
            <span><strong>{{ stats.sacrificeBlock }}</strong> <small>/ 20</small></span>
            <span>{{ hpPercent <= 25 ? t('≤25% 翻倍') : t('常规值') }}</span>
          </li>
        </ul>
      </div>
    </div>

    <details class="bc-formula">
      <summary>{{ t('完整规则与国王魔杖加成') }}</summary>
      <div class="bc-formula-body">
        <p><strong>{{ t('面板复生种类：') }}</strong>{{ t('累计击杀种数 × 随从战术成长速率 + 满腐化国王魔杖额外 +3；满 20 达到 −40% 冷却缩减上限，并将刻印与附加伤害转为位面伤害。') }}</p>
        <p><strong>{{ t('国王魔杖加成：') }}</strong>{{ t('手持任意可用国王魔杖（含普通态）均提供 +5 初始弹射（10/20 → 15/25）；仅满腐化额外提供 +3 复生种类。') }}</p>
        <p><strong>{{ t('冷却倍率作用域：') }}</strong>{{ t('「友善的荒尹沐：技能冷却」缩放全部 7 项棋盘指令与 40s 重召影子冷却；不缩放单颗鬼火制造耗时与「长考」29s 持续时间。') }}</p>
        <p><strong>{{ t('溢出转化增伤：') }}</strong>{{ t('超过 40% 上限的溢出冷却缩减按 8 倍转化为直击伤害加成（即复生种类超过 20 后，每多 1 点使贤者鬼火与远程反击鬼火直击伤害 +16%）。') }}</p>
      </div>
    </details>
  </section>
</template>

<style scoped>
.bc-config-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin-bottom: 12px;
}
.bc-select {
  margin-left: 4px;
  padding: 2px 6px;
  border: 1px solid var(--ink-line);
  border-radius: 4px;
  background: var(--ink-paper);
  color: var(--ink-text);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}
</style>
