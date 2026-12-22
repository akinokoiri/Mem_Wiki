<template>
  <div class="repair-calc">
    <div class="calc-header">
      <span class="calc-icon" aria-hidden="true">🔮</span>
      <p class="calc-title">{{ t("芒式修补模拟器") }}</p>
      <div class="mode-segmented" role="group" :aria-label="t('修补机制')">
        <button
          type="button"
          class="mode-pill"
          :class="{ 'is-active': mode === 'new' }"
          :aria-pressed="mode === 'new'"
          @click="mode = 'new'"
        >{{ t("反转术式") }}</button>
        <button
          type="button"
          class="mode-pill"
          :class="{ 'is-active': mode === 'old' }"
          :aria-pressed="mode === 'old'"
          @click="mode = 'old'"
        >{{ t("赌徒修补") }}</button>
      </div>
    </div>
    <div class="calc-body">
      <div class="slider-container">
        <div class="slider-header">
          <label :for="sliderId">{{ targetType === 'stack' ? t("堆叠易腐物当前新鲜度") : t("目标物品剩余耐久") }}</label>
          <span class="slider-val">{{ currentDur }}%</span>
        </div>
        <input 
          :id="sliderId"
          type="range" 
          v-model.number="currentDur" 
          min="0" 
          max="99" 
          class="dur-slider"
          :aria-valuetext="currentDur + '%'"
        />
        <div class="slider-labels">
          <span>{{ targetType === 'stack' ? t("0% (腐烂边缘)") : t("0% (破损)") }}</span>
          <span>{{ targetType === 'stack' ? t("99% (接近满鲜)") : t("99% (接近完好)") }}</span>
        </div>
      </div>

      <div class="stack-controls">
        <label class="stack-toggle">
          <input v-model="isStack" type="checkbox" />
          <span>{{ t("易腐堆叠批量修补（整组单次掷骰）") }}</span>
        </label>
        <div v-if="isStack" class="stack-inputs">
          <label class="stack-field">
            <span>{{ t("堆叠数量") }}</span>
            <input v-model.number="stackSize" type="number" min="1" max="40" :aria-label="t('堆叠数量')" />
          </label>
          <label class="stack-field">
            <span>{{ t("工具剩余耐久") }}</span>
            <input v-model.number="toolUses" type="number" min="0" max="100" :aria-label="t('工具剩余耐久')" />
          </label>
        </div>
      </div>

      <div class="results-container">
        <LiveStatus visually-hidden :message="resultAnnouncement" :debounce="250" />
        <div class="result-row border-dash">
          <span class="result-label">{{ t("修补成功率") }}</span>
          <span v-if="isStack && !canInitiate" class="result-val">
            {{ t("未发动（不掷骰）") }} <small class="sub-note">({{ t("满足耐久后") }} {{ successChance }}%)</small>
          </span>
          <span v-else class="result-val highlight" :style="{ color: successColor }">
            {{ successChance }}%
          </span>
        </div>
        <div class="result-row border-dash">
          <span class="result-label">{{ isStack ? t("成功时工具消耗") : t("工具消耗耐久") }}</span>
          <span class="result-val">
            <template v-if="isStack">
              <template v-if="canInitiate">{{ stackSuccessCost }} {{ t("点") }} <small class="sub-note">({{ t("单件") }} {{ singleToolCost }} × {{ repairedCount }})</small></template>
              <template v-else>{{ t("耐久不足，无法发动") }}</template>
            </template>
            <template v-else>{{ singleToolCost }} {{ t("点") }}</template>
          </span>
        </div>
        <div v-if="!isStack && mode === 'new' && singleToolCost === 0" class="calc-hint">
          {{ t("目标剩余 70%（30% 成功率）时实际耗 0 点工具耐久，但发动仍需工具剩余耐久 ≥ 1。") }}
        </div>
        <div v-if="isStack" class="result-row border-dash">
          <span class="result-label">{{ t("成功批量结果") }}</span>
          <span class="result-val">
            <template v-if="canInitiate">
              {{ t("修补") }} {{ repairedCount }} / {{ clampedStackSize }} · {{ t("整组新鲜度") }} → {{ refreshedFreshness }}%
            </template>
            <template v-else>{{ t("需工具耐久") }} ≥ {{ requiredUses }}</template>
          </span>
        </div>
        <div v-if="isStack && !canInitiate" class="calc-hint">
          {{ t("工具耐久不足，不会掷骰且不触发奖惩；下方卡片仅作发动后的条件预览。") }}
        </div>

        <div v-if="mode === 'new'" class="details-section" :class="{ 'is-preview': isStack && !canInitiate }">
          <div class="detail-card success-card">
            <div class="card-title text-success">{{ t("修补成功奖励") }}</div>
            <div>{{ t("灵魂值:") }} <span class="text-soul">+{{ rewardSoul }}</span></div>
            <div class="card-desc">{{ t("（灵魂满后，每 1 点溢出转 2 点理智；理智也满后按与原溢出灵魂 1:1 转为生命）") }}</div>
          </div>
          <div class="detail-card failure-card">
            <div class="card-title text-danger">{{ t("修补失败代价") }}</div>
            <div>{{ t("扣除灵魂:") }} <span class="text-danger">-{{ penaltySoul }}</span> · {{ t("耗工具耐久") }} {{ singleToolCost }} {{ t("点") }}</div>
            <div class="card-desc">{{ t("灵魂不足的部分改为扣 2 倍理智；理智仍不足的部分按未扣完的理智 1:1 扣生命（最低保留 1 血，不致死）") }}</div>
          </div>
        </div>

        <div v-else class="details-section" :class="{ 'is-preview': isStack && !canInitiate }">
          <div class="detail-card success-card">
            <div class="card-title text-success">{{ t("修补成功奖励") }}</div>
            <div class="card-desc">{{ isStack ? t("不回复灵魂；按工具剩余耐久批量修补（消耗工具耐久 10 × 实际件数）并按比例折算整组新鲜度。") : t("不回复灵魂；目标直接恢复至 100%（消耗 10 点工具耐久）。") }}</div>
          </div>
          <div class="detail-card failure-card">
            <div class="card-title text-danger">{{ t("修补失败代价") }}</div>
            <div>{{ t("扣除理智:") }} <span class="text-danger">-30</span> · {{ t("固定耗工具耐久 10 点") }}</div>
            <div class="card-desc">{{ t("50% 概率在身边刷出 1～2 只无掉落的暗影生物") }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useWikiLocale } from '../../data/locale.js'
const { t } = useWikiLocale()
import { ref, computed, useId } from 'vue'
import LiveStatus from './LiveStatus.vue'

const sliderId = useId()

// Verified against mods/mem_plus/scripts/components/mem_repair.lua:92-139, 264-313.
const currentDur = ref(50)
const mode = ref('new')
const isStack = ref(false)
const stackSize = ref(10)
const toolUses = ref(100)

const targetType = computed(() => (isStack.value ? 'stack' : 'single'))
const clampedStackSize = computed(() => Math.max(1, Math.min(40, Math.round(Number(stackSize.value) || 1))))
const clampedToolUses = computed(() => Math.max(0, Math.min(100, Math.floor(Number(toolUses.value) || 0))))

// 计算成功率（堆叠易腐物整组只掷一次骰子）
const successChance = computed(() => {
  return mode.value === 'new' ? 100 - currentDur.value : currentDur.value
})

// 成功率的颜色标识
const successColor = computed(() => {
  if (mode.value === 'new') return 'var(--ink-tip)'
  return successChance.value > 50 ? 'var(--ink-tip)' : 'var(--ink-danger)'
})

// 单件工具耐久消耗
const singleToolCost = computed(() => {
  if (mode.value === 'new') {
    return Math.floor(Math.min(30, Math.abs(successChance.value - 30)) + 0.5)
  }
  return 10
})

// 发动所需最低耐久：新版 0 耗点仍需 >= 1，旧版需 >= 10
const requiredUses = computed(() => {
  return mode.value === 'new' ? Math.max(1, singleToolCost.value) : 10
})

const canInitiate = computed(() => clampedToolUses.value >= requiredUses.value)

// 堆叠批量修补件数（新版 0 耗点按 max(1, consume) 计算可修件数上限，但总耗为 0）
const repairedCount = computed(() => {
  if (!canInitiate.value) return 0
  const perItemCap = mode.value === 'new' ? Math.max(1, singleToolCost.value) : 10
  return Math.min(clampedStackSize.value, Math.floor(clampedToolUses.value / perItemCap))
})

const stackSuccessCost = computed(() => repairedCount.value * singleToolCost.value)

const refreshedFreshness = computed(() => {
  const n = clampedStackSize.value
  const k = repairedCount.value
  if (k <= 0) return currentDur.value
  const pct = ((n - k) * currentDur.value + k * 100) / n
  return Number(pct.toFixed(1)).toString()
})

// 成功灵魂值奖励
const rewardSoul = computed(() => {
  if (mode.value === 'new') {
    return Math.floor(Math.max(0, 70 - Math.abs(successChance.value - 30)) + 0.5)
  }
  return 0
})

// 失败灵魂值惩罚
const penaltySoul = computed(() => {
  if (mode.value === 'new') {
    return Math.floor(Math.max(0, 70 - Math.abs(successChance.value - 70)) + 0.5)
  }
  return 0
})

const resultAnnouncement = computed(() => {
  if (isStack.value && !canInitiate.value) {
    return `${t('修补成功率')} ${t('未发动（不掷骰）')} · ${t('需工具耐久')} ≥ ${requiredUses.value} · ${t('工具耐久不足，不会掷骰且不触发奖惩；下方卡片仅作发动后的条件预览。')}`
  }
  const parts = [`${t('修补成功率')} ${successChance.value}%`]
  if (isStack.value) {
    parts.push(`${t('成功时工具消耗')} ${stackSuccessCost.value} ${t('点')}`)
    parts.push(`${t('修补')} ${repairedCount.value} / ${clampedStackSize.value} · ${t('整组新鲜度')} → ${refreshedFreshness.value}%`)
  } else {
    parts.push(`${t('工具消耗耐久')} ${singleToolCost.value} ${t('点')}`)
    if (mode.value === 'new' && singleToolCost.value === 0) {
      parts.push(t('目标剩余 70%（30% 成功率）时实际耗 0 点工具耐久，但发动仍需工具剩余耐久 ≥ 1。'))
    }
  }
  return parts.join(' · ')
})
</script>

<style scoped>
.repair-calc {
  border: 1px solid var(--mem-border);
  border-radius: 8px;
  background: var(--mem-bg-soft);
  padding: 16px;
  box-shadow: 0 4px 12px var(--mem-table-shadow);
  box-sizing: border-box;
  width: 100%;
  margin-top: 10px;
  font-family: inherit;
  transition: all 0.3s ease;
}

.repair-calc:hover {
  border-color: var(--mem-heading-sub);
  box-shadow: 0 6px 16px var(--ink-shadow);
}

.calc-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  border-bottom: 2px solid var(--mem-border);
  padding-bottom: 10px;
}

.calc-icon {
  font-size: 18px;
}

.calc-title {
  margin: 0 !important;
  font-size: 15px !important;
  color: var(--mem-heading) !important;
  font-weight: bold !important;
  flex: 1 1 auto;
  min-width: 120px;
  border: none !important;
  padding: 0 !important;
}

.mode-segmented {
  display: inline-grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3px;
  padding: 3px;
  border: 1px solid var(--ink-line);
  border-radius: 999px;
  background: var(--ink-soft);
  flex: 1 0 100%;
}

.mode-pill {
  min-height: 32px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--ink-secondary);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
}

.mode-pill:hover:not(.is-active) {
  color: var(--ink-text);
  border-color: var(--ink-line);
  background: color-mix(in srgb, var(--ink-paper) 70%, transparent);
}

.mode-pill:focus-visible {
  outline: 2px solid var(--ink-lunar);
  outline-offset: 1px;
}

.mode-pill.is-active {
  border-color: var(--ink-lunar);
  background: var(--ink-lunar);
  color: var(--ink-on-accent);
  font-weight: 700;
}

@media (max-width: 640px) {
  .repair-calc {
    padding: 12px;
  }
}

.calc-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.slider-container {
  display: flex;
  flex-direction: column;
}

.slider-header {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  margin-bottom: 4px;
  color: var(--mem-text-2);
}

.slider-val {
  font-weight: bold;
  color: var(--mem-heading-sub);
}

.dur-slider {
  width: 100%;
  cursor: pointer;
  margin: 4px 0;
  accent-color: var(--ink-link);
}

.slider-labels {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--mem-text-2);
  margin-top: 2px;
}

.results-container {
  background: var(--mem-bg);
  padding: 10px;
  border-radius: 6px;
  border: 1px solid var(--mem-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.result-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 6px;
}

.border-dash {
  border-bottom: 1px dashed var(--mem-border);
}

.result-label {
  font-size: 12px;
  color: var(--mem-text-2);
}

.result-val {
  font-size: 14px;
  font-weight: bold;
  color: var(--mem-text-1);
}

.result-val.highlight {
  font-size: 18px;
}

.details-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11px;
  margin-top: 4px;
}

.detail-card {
  padding: 8px;
  border-radius: 4px;
  line-height: 1.4;
}

.success-card {
  background: var(--ink-tip-bg);
  border-left: 3px solid var(--ink-tip);
}

.failure-card {
  background: var(--ink-danger-bg);
  border-left: 3px solid var(--ink-danger);
}

.card-title {
  font-weight: bold;
  margin-bottom: 2px;
}

.text-success {
  color: var(--ink-tip);
}

.text-danger {
  color: var(--ink-danger);
}

.text-soul {
  font-weight: bold;
  color: var(--ink-link);
}

.card-desc {
  color: var(--mem-text-2);
  margin-top: 1px;
}

.stack-controls {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  color: var(--mem-text-2);
}

.stack-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.stack-toggle input {
  accent-color: var(--ink-link);
  cursor: pointer;
}

.stack-inputs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
}

.stack-field {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stack-field input {
  width: 60px;
  padding: 2px 6px;
  border: 1px solid var(--mem-border);
  border-radius: 4px;
  background: var(--mem-bg);
  color: var(--mem-text-1);
  font: inherit;
  text-align: center;
}

.sub-note {
  font-size: 11px;
  font-weight: normal;
  color: var(--mem-text-2);
}

.details-section.is-preview {
  padding: 6px;
  border: 1px dashed var(--ink-rule);
  border-radius: 6px;
  background: var(--ink-soft);
}

.calc-hint {
  font-size: 11px;
  color: var(--mem-text-2);
  line-height: 1.45;
}
</style>
