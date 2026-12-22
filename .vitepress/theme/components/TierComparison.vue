<script setup>
import { computed, ref } from 'vue'
import { useWikiLocale } from '../../data/locale.js'

const { t } = useWikiLocale()

// Reusable 3-tier comparative matrix (e.g. 常态 / 启迪 / 天启, Dreadsaw forms, Collar Lv.I–III).
// Desktop >=900px: dense 4-column table with soft tier tinting + live effective/base values.
// Mobile <900px: stacked self-contained cards with per-tier filter.
const props = defineProps({
  rows: { type: Array, required: true },
  tierLabels: {
    type: Array,
    default: () => [
      { key: 'tier1', label: '常态' },
      { key: 'tier2', label: '启迪' },
      { key: 'tier3', label: '天启' },
    ],
  },
  activeId: { type: String, default: '' },
  liveHint: { type: String, default: '' },
  leftColumnLabel: { type: String, default: '指令与参数' },
})

const emit = defineEmits(['select'])
const filterKey = ref('all')

const visibleTiers = computed(() =>
  props.tierLabels
    .map((tier, idx) => ({ ...tier, idx }))
    .filter(tier => filterKey.value === 'all' || filterKey.value === tier.key),
)
</script>

<template>
  <div class="tier-matrix">
    <div class="tier-matrix-toolbar">
      <div class="tier-filter-tabs" role="tablist" :aria-label="t('按阶位筛选')">
        <button
          type="button"
          role="tab"
          class="tier-filter-btn"
          :class="{ 'is-active': filterKey === 'all' }"
          :aria-selected="filterKey === 'all'"
          @click="filterKey = 'all'"
        >
          {{ t('全部对比') }}
        </button>
        <button
          v-for="tier in tierLabels"
          :key="tier.key"
          type="button"
          role="tab"
          class="tier-filter-btn"
          :class="{ 'is-active': filterKey === tier.key }"
          :aria-selected="filterKey === tier.key"
          @click="filterKey = tier.key"
        >
          {{ t(tier.label) }}
        </button>
      </div>
      <span v-if="liveHint" class="tier-live-pill">{{ t(liveHint) }}</span>
    </div>

    <div class="tier-table-shell" role="table">
      <div v-if="filterKey === 'all'" class="tier-thead-group" role="rowgroup">
        <div class="tier-thead" role="row">
          <span role="columnheader">{{ t(leftColumnLabel) }}</span>
          <span v-for="tier in tierLabels" :key="`th-${tier.key}`" role="columnheader">{{ t(tier.label) }}</span>
        </div>
      </div>

      <div
        v-for="row in rows"
        :key="row.id"
        :id="row.anchorId || `tier-row-${row.id}`"
        class="tier-row-group"
        :class="{ 'is-focused': activeId === row.id }"
        role="rowgroup"
      >
        <div
          class="tier-row"
          :class="{ 'is-filtered': filterKey !== 'all' }"
          role="row"
          @click="emit('select', row.id)"
        >
          <div class="tier-row-meta" role="rowheader">
            <div class="tier-row-title">
              <h4>
                <button
                  type="button"
                  class="tier-row-select"
                  :aria-pressed="activeId === row.id"
                  @click.stop="emit('select', row.id)"
                >
                  {{ t(row.name) }}
                </button>
              </h4>
              <span v-if="row.badge" class="tier-req-pill">{{ t(row.badge) }}</span>
            </div>
            <dl v-if="row.kpis?.length" class="tier-row-kpis">
              <div v-for="kpi in row.kpis" :key="kpi.label">
                <dt>{{ t(kpi.label) }}</dt>
                <dd>
                  <strong>{{ t(kpi.value) }}</strong>
                  <small v-if="kpi.base && kpi.base !== kpi.value"> / {{ t(kpi.base) }}</small>
                </dd>
              </div>
            </dl>
          </div>

          <div
            v-for="tier in visibleTiers"
            :key="`${row.id}-${tier.key}`"
            class="tier-cell"
            :class="`is-t${tier.idx + 1}`"
            role="cell"
          >
            <span class="tier-cell-label">{{ t(tier.label) }}</span>
            <p>{{ t(row[tier.key] || '') }}</p>
          </div>
        </div>

        <div v-if="row.notes" class="tier-boundary-row" role="row">
          <div role="cell" :aria-colspan="filterKey === 'all' ? tierLabels.length + 1 : 2">
            <details class="tier-boundary">
              <summary>{{ t('边界与例外') }}</summary>
              <p>{{ t(row.notes) }}</p>
            </details>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
