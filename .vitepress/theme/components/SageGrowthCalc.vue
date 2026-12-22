<script setup>
import { computed, ref } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
import LiveStatus from './LiveStatus.vue'
import ToggleButtonGroup from './ToggleButtonGroup.vue'

const { t } = useWikiLocale()

// Formula-transparent growth & health-prep calculator for Sage's Masque (mem_sage_tactics).
// Verified against mods/mem_plus/scripts/util/mem_sage_rules.lua:
// EffectiveGrowth = baseGrowth * TACTICS_GROWTH_MULT + (corrupted king_cane ? 3 : 0)
// InitialBounces = (Mastery II ? 20 : 10) + (any usable king_cane ? 5 : 0)
// SHADOW_PET_CD scales all 7 commands (incl. Long Think 40s base CD) + 40s recall CD, NOT prep time/HP or Long Think's fixed +3s exit CD.
const growth = ref(18)
const caneMode = ref('none') // 'none' | 'normal' | 'corrupted'
const growthMult = ref(1)
const cdScale = ref(1)
const hpPercent = ref(100)
const hasMastery2 = ref(true)

const growthMultSteps = [0, 0.5, 0.75, 1, 1.5, 2, 3]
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
  const planarUnlocked = effective >= 12
  const maxCdr = effective >= 20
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
    maxCdr,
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
    longthinkCd: roundCd(40 * scale),
    summonCd: roundCd(40 * scale),
  }
})

const presets = computed(() => [
  { label: growthMult.value === 1 ? '0 种（起步）' : '0 种', value: 0 },
  { label: growthMult.value === 1 ? '12 种（解锁位面）' : '12 种', value: 12 },
  { label: growthMult.value === 1 ? '20 种（冷却缩减封顶）' : '20 种', value: 20 },
  { label: growthMult.value === 1 ? '31 种（原版收齐参考）' : '31 种', value: 31, caneMode: 'none' },
  { label: growthMult.value === 1 ? '31 种 + 满腐化魔杖（34 点）' : '31 种 + 满腐化魔杖', value: 31, caneMode: 'corrupted' },
])

const applyPreset = (p) => {
  growth.value = p.value
  if (p.caneMode !== undefined) {
    caneMode.value = p.caneMode
  }
}

const isPresetActive = (p) => (
  growth.value === p.value && (p.caneMode === undefined || caneMode.value === p.caneMode)
)

const presetItems = computed(() => presets.value.map(p => ({
  key: p.label,
  value: p.value,
  label: t(p.label),
  pressed: isPresetActive(p),
  caneMode: p.caneMode,
})))

const growthStageText = computed(() => (
  stats.value.effective > 20
    ? t('位面升级已解锁 · 超过 20 点后每点直击伤害 +16%')
    : stats.value.maxCdr
      ? t('满冷却缩减 · 位面升级已解锁')
      : stats.value.planarUnlocked
        ? t('已解锁位面升级 · 继续累积冷却缩减')
        : t('累积冷却缩减（上限 40%）')
))

const hpStageText = computed(() => (
  hpPercent.value <= 25
    ? t('低生命极限：制造鬼火最快、耗血最低 · 弃子格挡翻倍')
    : t('常规鬼火制造区间')
))
</script>

<template>
  <section class="beacon-calc" aria-labelledby="sage-calc-heading">
    <header class="bc-head">
      <p id="sage-calc-heading" class="bc-title">{{ t('魂魄棋手复生种类成长与鬼火制造试算') }}</p>
      <p class="bc-desc">
        {{ t('按累计击杀的不重复 13 种原版月亮变异与附身形态（含附身底盘）、真暗影寄生面具生物与 2 种友善随从本体种数，结合国王魔杖状态、成长速率与技能冷却倍率实时推算。') }}
      </p>
    </header>

    <div class="bc-toolbar">
      <div class="bc-toolbar-group">
        <label class="bc-field">
          <span class="bc-field-label">{{ t('国王魔杖') }}</span>
          <select v-model="caneMode" class="bc-select" :aria-label="t('国王魔杖状态')">
            <option value="none">{{ t('未手持') }}</option>
            <option value="normal">{{ t('普通（+5 弹射）') }}</option>
            <option value="corrupted">{{ t('满腐化（+5 弹射 / +3 复生种类）') }}</option>
          </select>
        </label>
        <label class="bc-check">
          <input v-model="hasMastery2" type="checkbox" />
          <span class="bc-switch" aria-hidden="true"></span>
          <span class="bc-check-label">{{ t('灵魂实体专精二级') }}</span>
        </label>
      </div>

      <div class="bc-toolbar-group">
        <label class="bc-field">
          <span class="bc-field-label">{{ t('随从战术：成长速率') }}</span>
          <select v-model.number="growthMult" class="bc-select" :aria-label="t('随从战术：成长速率')">
            <option v-for="step in growthMultSteps" :key="step" :value="step">×{{ step }}</option>
          </select>
        </label>
        <label class="bc-field">
          <span class="bc-field-label">{{ t('友善的荒尹沐：技能冷却') }}</span>
          <select v-model.number="cdScale" class="bc-select" :aria-label="t('友善的荒尹沐：技能冷却')">
            <option v-for="step in cdScaleSteps" :key="step" :value="step">×{{ step }}</option>
          </select>
        </label>
      </div>
    </div>

    <div class="bc-sliders">
      <div class="bc-slider-box">
        <div class="bc-slider-top">
          <label for="sage-growth-slider" class="bc-slider-label">
            <span>{{ t('面板复生种类') }}</span>
            <strong :class="stats.effective > 20 ? 'is-s3' : stats.planarUnlocked ? 'is-s2' : 'is-s1'">{{ fmtNum(stats.effective) }}</strong>
            <small v-if="stats.mult !== 1 || stats.isCorruptedCane" class="bc-formula-inline">
              ({{ stats.baseGrowth }}<template v-if="stats.mult !== 1"> × {{ stats.mult }}</template><template v-if="stats.isCorruptedCane"> + 3</template>)
            </small>
          </label>
          <LiveStatus
            tag="span"
            class="bc-stage-pill"
            :class="stats.effective > 20 ? 'is-s3' : stats.planarUnlocked ? 'is-s2' : 'is-s1'"
            :message="growthStageText"
            :debounce="250"
          />
        </div>

        <div class="bc-track-wrap">
          <div class="bc-range-stage" :style="{ '--bc-ratio': growth / 40 }">
            <div class="bc-track-segments" style="grid-template-columns: 3fr 2fr 5fr;" aria-hidden="true">
              <span class="bc-seg-1"></span>
              <span class="bc-seg-2"></span>
              <span class="bc-seg-3"></span>
            </div>
            <span
              class="bc-track-fill"
              :class="stats.effective > 20 ? 'is-s3' : stats.planarUnlocked ? 'is-s2' : 'is-s1'"
              aria-hidden="true"
            ></span>
            <input
              id="sage-growth-slider"
              v-model.number="growth"
              type="range"
              min="0"
              max="40"
              step="1"
              class="bc-range"
              :class="stats.effective > 20 ? 'is-s3' : stats.planarUnlocked ? 'is-s2' : 'is-s1'"
            />
          </div>
          <div class="bc-ticks is-positioned" aria-hidden="true">
            <span style="--tick: 0">0</span>
            <span style="--tick: 0.3">12</span>
            <span style="--tick: 0.5">20</span>
            <span style="--tick: 0.775">31</span>
            <span style="--tick: 1">40</span>
          </div>
        </div>

        <ToggleButtonGroup
          class="bc-presets"
          :items="presetItems"
          :label="t('常用复生种类预设')"
          button-class="bc-preset"
          @select="applyPreset"
        />
      </div>

      <div class="bc-slider-box">
        <div class="bc-slider-top">
          <label for="sage-hp-slider" class="bc-slider-label">
            <span>{{ t('荒尹沐当前生命比例') }}</span>
            <strong :class="hpPercent <= 25 ? 'is-s3' : 'is-s1'">{{ hpPercent }}%</strong>
          </label>
          <LiveStatus
            tag="span"
            class="bc-stage-pill"
            :class="hpPercent <= 25 ? 'is-s3' : 'is-s1'"
            :message="hpStageText"
            :debounce="250"
          />
        </div>

        <div class="bc-track-wrap">
          <div class="bc-range-stage" :style="{ '--bc-ratio': (hpPercent - 10) / 90 }">
            <div class="bc-track-segments" style="grid-template-columns: 1fr 5fr;" aria-hidden="true">
              <span class="bc-seg-3"></span>
              <span class="bc-seg-1"></span>
            </div>
            <span
              class="bc-track-fill"
              :class="hpPercent <= 25 ? 'is-s3' : 'is-s1'"
              aria-hidden="true"
            ></span>
            <input
              id="sage-hp-slider"
              v-model.number="hpPercent"
              type="range"
              min="10"
              max="100"
              step="5"
              class="bc-range"
              :class="hpPercent <= 25 ? 'is-s3' : 'is-s1'"
            />
          </div>
          <div class="bc-ticks is-positioned" aria-hidden="true">
            <span style="--tick: 0">10%</span>
            <span style="--tick: 0.1667">25%</span>
            <span style="--tick: 0.4444">50%</span>
            <span style="--tick: 0.7222">75%</span>
            <span style="--tick: 1">100%</span>
          </div>
        </div>
      </div>
    </div>

    <dl class="bc-metrics">
      <div :class="{ 'is-active': stats.capacity > 1 }">
        <dt>{{ t('鬼火库存上限') }}</dt>
        <dd>{{ stats.capacity }} <small v-if="stats.capacity > 9">({{ t('环绕最多可见 9 颗') }})</small></dd>
        <dd class="metric-note">{{ t('基础 1 + 每满 4 种 +1') }} · {{ t('初始弹射') }} {{ stats.baseBounces }}</dd>
      </div>
      <div :class="{ 'is-active': stats.cdrPct > 0, 'is-planar': stats.planarUnlocked }">
        <dt>{{ t('棋局冷却缩减') }}</dt>
        <dd>{{ stats.cdrPct <= 0 ? '0%' : `−${stats.cdrPct}%` }}</dd>
        <dd class="metric-note">{{ stats.planarUnlocked ? t('每点 −2%（上限 −40%）；满 12 点解锁位面刻印与奖励（延迟引爆窗内位面部分按 50% 物理 + 50% 位面折算）') : t('每点 −2%（上限 −40%）；未满 12 点为物理伤害') }}</dd>
      </div>
      <div :class="{ 'is-active': stats.effective > 20, 'is-overflow': stats.effective > 20 }">
        <dt>{{ t('鬼火直击倍率') }}</dt>
        <dd>{{ stats.overflowMult.toFixed(2) }}×</dd>
        <dd class="metric-note">{{ stats.overflowPct > 0 ? `+${stats.overflowPct}%` : t('超过 20 后每多 1 点 +16%') }}</dd>
      </div>
    </dl>

    <div class="bc-panels">
      <div class="bc-panel">
        <h4>{{ t('有效指令与重召冷却') }}</h4>
        <ul class="bc-cd-list is-paired">
          <li>
            <div class="bc-row-meta">
              <span class="bc-row-name">{{ t('争先') }}</span>
              <small class="bc-row-note">{{ t('鬼火库存最多补至') }} {{ stats.capacity + 1 }} {{ t('颗') }}</small>
            </div>
            <span class="bc-row-val"><strong>{{ stats.initiativeCd }}s</strong> <small>/ 15s</small></span>
          </li>
          <li>
            <div class="bc-row-meta">
              <span class="bc-row-name">{{ t('回防') }}</span>
              <small class="bc-row-note">{{ t('影子间每次巡回耗 1 次弹射（冲锋与返程不耗）') }}</small>
            </div>
            <span class="bc-row-val"><strong>{{ stats.fallbackCd }}s</strong> <small>/ 10s</small></span>
          </li>
          <li>
            <div class="bc-row-meta">
              <span class="bc-row-name">{{ t('易位') }}</span>
              <small class="bc-row-note">{{ t('荒尹沐与换位目标全程无敌（约 0.9s）') }}</small>
            </div>
            <span class="bc-row-val"><strong>{{ stats.transposeCd }}s</strong> <small>/ 10s</small></span>
          </li>
          <li>
            <div class="bc-row-meta">
              <span class="bc-row-name">{{ t('升变：刻印 / 弃子') }}</span>
              <small class="bc-row-note">{{ t('仅随技能冷却倍率缩放') }}</small>
            </div>
            <span class="bc-row-val"><strong>{{ stats.markBetaCd }}s</strong> <small>/ 3s</small></span>
          </li>
          <li>
            <div class="bc-row-meta">
              <span class="bc-row-name">{{ t('将军 / 长考 / 重召') }}</span>
              <small class="bc-row-note">{{ t('长考无时长上限，结束追加固定 3s 冷却') }}</small>
            </div>
            <span class="bc-row-val"><strong>{{ stats.strikeCd }}s / {{ stats.longthinkCd }}s / {{ stats.summonCd }}s</strong></span>
          </li>
        </ul>
      </div>

      <div class="bc-panel">
        <h4>{{ t('鬼火制造与弃子格挡（轮盘显示为整备）') }}</h4>
        <ul class="bc-cd-list is-paired">
          <li>
            <div class="bc-row-meta">
              <span class="bc-row-name">{{ t('单颗制造耗时') }}</span>
              <small class="bc-row-note">{{ t('最快 0.75s（不受技能冷却倍率影响）') }}</small>
            </div>
            <span class="bc-row-val"><strong>{{ stats.prepTime }}s</strong> <small>/ 3.0s</small></span>
          </li>
          <li>
            <div class="bc-row-meta">
              <span class="bc-row-name">{{ t('单颗制造耗血') }}</span>
              <small class="bc-row-note">{{ t('最低 2.5 HP') }}</small>
            </div>
            <span class="bc-row-val"><strong>{{ stats.prepHp }} HP</strong> <small>/ 10 HP</small></span>
          </li>
          <li>
            <div class="bc-row-meta">
              <span class="bc-row-name">{{ t('弃子单颗格挡') }}</span>
              <small class="bc-row-note">{{ hpPercent <= 25 ? t('荒尹沐生命 ≤25% 时翻倍') : t('常规值（荒尹沐生命 >25%）') }}</small>
            </div>
            <span class="bc-row-val"><strong>{{ stats.sacrificeBlock }} {{ t('点伤害') }}</strong> <small>/ 20 {{ t('点伤害') }}</small></span>
          </li>
        </ul>
      </div>
    </div>

    <details class="bc-formula">
      <summary>{{ t('完整规则与国王魔杖加成') }}</summary>
      <div class="bc-formula-body">
        <p><strong>{{ t('面板复生种类：') }}</strong>{{ t('累计击杀种数 × 随从战术成长速率 + 满腐化国王魔杖额外 +3；满 12 解锁位面刻印与连爆／长考位面奖励（延迟引爆窗内位面部分按 50% 物理 + 50% 位面折算），满 20 达到 −40% 冷却缩减上限。') }}</p>
        <p><strong>{{ t('国王魔杖加成：') }}</strong>{{ t('手持任意可用国王魔杖（含普通态）均提供 +5 初始弹射（10/20 → 15/25）；仅满腐化额外提供 +3 复生种类。') }}</p>
        <p><strong>{{ t('冷却倍率作用域：') }}</strong>{{ t('「友善的荒尹沐：技能冷却」缩放全部 7 项棋盘指令（含「长考」40s 基础冷却）与 40s 重召影子冷却；不缩放单颗鬼火制造耗时与「长考」结束时固定的 3s 追加冷却（长考无驻足时长上限）。') }}</p>
        <p><strong>{{ t('原版收齐算例参考：') }}</strong>{{ t('13 种原版指定形态（含附身底盘）+ 17 种可死后被暗域先驱寄生的原版生物 + 1 种被附身的尸体 = 31 点（库存 8 颗）；手持满腐化国王魔杖额外 +3 计为 34 点（库存 9 颗，争先最多补至 10 颗）。模组 2 种友善随从本体另计，并非整局硬上限；替身生物、致命亮茄、共生亮茄与明眼青蛙均不计入。') }}</p>
        <p><strong>{{ t('溢出转化增伤：') }}</strong>{{ t('超过 40% 上限的溢出冷却缩减按 8 倍转化为直击伤害加成（即复生种类超过 20 后，每多 1 点使贤者鬼火与远程反击鬼火直击伤害 +16%）。') }}</p>
      </div>
    </details>
  </section>
</template>
