<script setup>
import { ref } from 'vue'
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

    <div class="tier-table-shell">
      <div v-if="filterKey === 'all'" class="tier-thead" aria-hidden="true">
        <span>{{ t(leftColumnLabel) }}</span>
        <span v-for="tier in tierLabels" :key="`th-${tier.key}`">{{ t(tier.label) }}</span>
      </div>

      <article
        v-for="row in rows"
        :key="row.id"
        :id="row.anchorId || `tier-row-${row.id}`"
        class="tier-row"
        :class="{ 'is-focused': activeId === row.id, 'is-filtered': filterKey !== 'all' }"
        @click="emit('select', row.id)"
      >
        <div class="tier-row-meta">
          <div class="tier-row-title">
            <h4>{{ t(row.name) }}</h4>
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

        <div class="tier-cells" :class="{ 'is-single': filterKey !== 'all' }">
          <div
            v-for="(tier, idx) in tierLabels"
            v-show="filterKey === 'all' || filterKey === tier.key"
            :key="`${row.id}-${tier.key}`"
            class="tier-cell"
            :class="`is-t${idx + 1}`"
          >
            <span class="tier-cell-label">{{ t(tier.label) }}</span>
            <p>{{ t(row[tier.key] || '') }}</p>
          </div>
        </div>

        <details v-if="row.notes" class="tier-boundary" @click.stop>
          <summary>{{ t('边界与例外') }}</summary>
          <p>{{ t(row.notes) }}</p>
        </details>
      </article>
    </div>
  </div>
</template>
