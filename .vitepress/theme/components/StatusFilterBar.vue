<script setup>
import { nextTick, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
import { focusProgrammatically } from '../focus-utils.js'

const { t } = useWikiLocale()

const categories = [
  { key: 'all', label: '全部状态' },
  { key: 'debuff', label: '减益（红条）' },
  { key: 'buff', label: '增益（金条）' },
  { key: 'stance', label: '姿态与常驻（紫条）' },
  { key: 'cooldown', label: '冷却与封锁（蓝条）' },
  { key: 'vanilla', label: '相关规则说明' },
]

const activeCategory = ref('all')
const query = ref('')
const matchCount = ref(null)
const totalCount = ref(0)
const searchInput = ref(null)

const applyFilter = () => {
  if (typeof document === 'undefined') return
  const entries = Array.from(document.querySelectorAll('.archive-statuses .status-entry'))
  totalCount.value = entries.length
  const q = query.value.trim().toLowerCase()
  const cat = activeCategory.value
  let visible = 0

  for (const el of entries) {
    const elCat = el.getAttribute('data-cat') || ''
    const uiCat = el.getAttribute('data-ui') || ''
    const catMatch = cat === 'all' || elCat.split(',').includes(cat) || uiCat === cat
    const textMatch = !q || el.textContent.toLowerCase().includes(q)
    const show = catMatch && textMatch
    el.hidden = !show
    if (show) visible++
  }

  matchCount.value = visible
}

const resetFilter = ({ restoreFocus = false } = {}) => {
  activeCategory.value = 'all'
  query.value = ''
  if (restoreFocus) {
    nextTick(() => {
      focusProgrammatically(searchInput.value)
    })
  }
}

const ensureHashVisible = () => {
  if (!window.location.hash) return
  try {
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = document.getElementById(id)
    const entry = target?.closest('.status-entry')
    if (entry && entry.hidden) {
      resetFilter()
    }
  } catch {}
}

watch([activeCategory, query], applyFilter)

onMounted(() => {
  applyFilter()
  ensureHashVisible()
  window.addEventListener('hashchange', ensureHashVisible)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', ensureHashVisible)
})
</script>

<template>
  <div class="status-filter-bar" role="search" :aria-label="t('筛选状态词条')">
    <div class="sf-tabs" role="tablist" :aria-label="t('按分类筛选')">
      <button
        v-for="cat in categories"
        :key="cat.key"
        type="button"
        role="tab"
        class="sf-tab"
        :class="[`is-${cat.key}`, { 'is-active': activeCategory === cat.key }]"
        :aria-selected="activeCategory === cat.key"
        @click="activeCategory = cat.key"
      >
        {{ t(cat.label) }}
      </button>
    </div>

    <div class="sf-search-row">
      <input
        ref="searchInput"
        v-model="query"
        type="search"
        class="sf-input"
        :placeholder="t('按状态名、来源或关键字筛选…')"
        :aria-label="t('搜索状态词条')"
      />
      <button
        v-if="activeCategory !== 'all' || query"
        type="button"
        class="sf-reset"
        @click="resetFilter({ restoreFocus: true })"
      >
        {{ t('重置') }}
      </button>
      <span v-if="matchCount !== null" class="sf-count" aria-live="polite">
        {{ t('显示') }} {{ matchCount }} / {{ totalCount }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.status-filter-bar {
  margin: 18px 0 24px;
  padding: 14px 16px;
  border: 1px solid var(--ink-rule);
  border-radius: 8px;
  background: var(--ink-surface);
}
.sf-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.sf-tab {
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--ink-line);
  border-radius: 999px;
  background: var(--ink-paper);
  color: var(--ink-secondary);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.sf-tab.is-active {
  border-color: var(--ink-lunar);
  background: var(--ink-lunar);
  color: var(--ink-on-accent);
}
.sf-search-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.sf-input {
  flex: 1 1 220px;
  min-height: 38px;
  padding: 6px 12px;
  border: 1px solid var(--ink-line);
  border-radius: 6px;
  background: var(--ink-paper);
  color: var(--ink-text);
  font: inherit;
  font-size: 14px;
}
.sf-input:focus-visible {
  outline: var(--ink-focus-width) solid var(--ink-focus-ring);
  outline-offset: 2px;
}
.sf-reset {
  min-height: 38px;
  padding: 0 12px;
  border: 1px solid var(--ink-line);
  border-radius: 6px;
  background: var(--ink-soft);
  color: var(--ink-text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.sf-count {
  margin-left: auto;
  font-size: 12.5px;
  color: var(--ink-muted);
  font-variant-numeric: tabular-nums;
}
</style>
