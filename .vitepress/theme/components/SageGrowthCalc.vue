<script setup>
import { computed, ref } from 'vue'
import { useWikiLocale } from '../../data/locale.js'

const { t } = useWikiLocale()

// Formula-transparent growth & health-prep calculator for Sage's Masque (mem_sage_tactics).
// Covers EffectiveGrowth = growth + (corrupted king_cane ? 3 : 0), Capacity, CooldownMult,
// Planar Ascension (>=20), OverflowDamageMultiplier (>20, +16% per point), and low-HP prep curve.
const growth = ref(18)
const hasCorruptedCane = ref(false)
const hpPercent = ref(100)
const hasMastery2 = ref(true)

const stats = computed(() => {
  const baseGrowth = Math.max(0, Math.round(Number(growth.value) || 0))
  const bonus = hasCorruptedCane.value ? 3 : 0
  const effective = baseGrowth + bonus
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

  const baseBounces = (hasMastery2.value ? 20 : 10) + (hasCorruptedCane.value ? 5 : 0)

  return {
    baseGrowth,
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
    initiativeCd: Math.round(15 * cdMult * 10) / 10,
    fallbackCd: Math.round(10 * cdMult * 10) / 10,
    transposeCd: Math.round(10 * cdMult * 10) / 10,
  }
})

const presets = [
  { label: '0 种（起步）', value: 0 },
  { label: '12 种', value: 12 },
  { label: '20 种（位面升格）', value: 20 },
  { label: '26 种（溢出增伤）', value: 26 },
]
</script>

<template>
  <section class="beacon-calc" aria-labelledby="sage-calc-heading">
    <div class="bc-head">
      <div>
        <h3 id="sage-calc-heading">{{ t('魂魄棋手复生图鉴成长与生命整备试算') }}</h3>
        <p class="bc-desc">
          {{ t('按累计击杀的不重复月亮变异体与暗影寄生体/替身种数，以及是否手持满腐化国王魔杖（有效计数 +3）实时推算。') }}
        </p>
      </div>
      <div class="bc-presets" style="margin-top: 0;">
        <label class="bc-channel-toggle">
          <input v-model="hasCorruptedCane" type="checkbox" />
          <span>{{ t('手持满腐化国王魔杖（+3）') }}</span>
        </label>
        <label class="bc-channel-toggle">
          <input v-model="hasMastery2" type="checkbox" />
          <span>{{ t('灵魂实体专精二级') }}</span>
        </label>
      </div>
    </div>

    <div class="bc-slider-box">
      <div class="bc-slider-top">
        <label for="sage-growth-slider" class="bc-slider-label">
          {{ t('图鉴有效计数') }} <strong>{{ stats.effective }}</strong>
          <small v-if="hasCorruptedCane" style="margin-left: 6px; opacity: 0.78;">({{ stats.baseGrowth }} + 3)</small>
        </label>
        <span class="bc-stage-pill" :class="stats.effective > 20 ? 'is-s3' : stats.planarUnlocked ? 'is-s2' : 'is-s1'">
          {{ stats.effective > 20 ? t('21+：位面升格 + 溢出转伤') : stats.planarUnlocked ? t('20：满冷却减免 + 位面升格') : t('0–19：常规冷却成长段') }}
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

      <div class="bc-presets" role="group" :aria-label="t('常用复生图鉴预设')">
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
          {{ hpPercent <= 25 ? t('残血极限：整备最快 · 弃子格挡翻倍') : t('常规整备区间') }}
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
      <div :class="{ 'is-active': stats.capacity > 1 }">
        <dt>{{ t('鬼火库存上限') }}</dt>
        <dd>{{ stats.capacity }} <small v-if="stats.capacity > 9">({{ t('视觉槽') }} 9)</small></dd>
        <small>{{ t('基础 1 + 每满 4 计数 +1') }} · {{ t('初始弹射') }} {{ stats.baseBounces }}</small>
      </div>
      <div :class="{ 'is-active': stats.cdrPct > 0 }">
        <dt>{{ t('棋局冷却缩减') }}</dt>
        <dd>{{ stats.cdrPct <= 0 ? '0%' : `−${stats.cdrPct}%` }}</dd>
        <small>{{ stats.planarUnlocked ? t('已解锁【位面升格】') : t('未满 20：物理魂印池') }}</small>
      </div>
      <div :class="{ 'is-active': stats.overflowMult > 1 }">
        <dt>{{ t('鬼火直击倍率') }}</dt>
        <dd>{{ stats.overflowMult.toFixed(2) }}×</dd>
        <small>{{ stats.overflowPct > 0 ? `+${stats.overflowPct}%` : t('有效计数 > 20 后每点 +16%') }}</small>
      </div>
    </dl>

    <div class="bc-panels">
      <div class="bc-panel">
        <h4>{{ t('有效战术冷却（争先 / 回防 / 易位）') }}</h4>
        <ul class="bc-cd-list">
          <li>
            <span>{{ t('争先（γ）') }}</span>
            <span><strong>{{ stats.initiativeCd }}s</strong> <small>/ 15s</small></span>
            <span>{{ t('补至') }} {{ stats.capacity + 1 }}</span>
          </li>
          <li>
            <span>{{ t('回防（α）') }}</span>
            <span><strong>{{ stats.fallbackCd }}s</strong> <small>/ 10s</small></span>
            <span>−1 {{ t('弹射') }}</span>
          </li>
          <li>
            <span>{{ t('易位') }}</span>
            <span><strong>{{ stats.transposeCd }}s</strong> <small>/ 10s</small></span>
            <span>26f {{ t('无敌') }}</span>
          </li>
        </ul>
      </div>

      <div class="bc-panel">
        <h4>{{ t('当前血量整备与弃子格挡') }}</h4>
        <ul class="bc-cd-list">
          <li>
            <span>{{ t('单颗整备耗时') }}</span>
            <span><strong>{{ stats.prepTime }}s</strong> <small>/ 3.0s</small></span>
            <span>{{ t('最低 0.75s') }}</span>
          </li>
          <li>
            <span>{{ t('单颗整备耗血') }}</span>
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
        <p><strong>{{ t('有效计数：') }}</strong>{{ t('累计击杀种数 + 手持满腐化国王魔杖时额外 +3；满 20 自动解锁【位面升格】并达到 −40% 冷却上限。') }}</p>
        <p><strong>{{ t('溢出转伤：') }}</strong>{{ t('有效计数超过 20 后，每高 1 点使贤者鬼火与远程反狙直击伤害 +16%。') }}</p>
      </div>
    </details>
  </section>
</template>
