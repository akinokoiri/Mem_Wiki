<script setup>
import { useWikiLocale } from '../../data/locale.js'
const { t } = useWikiLocale()
defineProps({
  label: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'pro' // 'pro' 或 'con'
  }
})
</script>

<template>
  <div class="stat-row" :class="type === 'pro' ? 'row-pro' : 'row-con'">
    <template v-if="type === 'pro'">
      <span class="badge badge-pro">{{ t(label) }}</span>
      <span class="detail-text"><slot></slot></span>
    </template>
    <template v-else>
      <span class="badge badge-con">{{ t(label) }}</span>
      <span class="detail-text"><slot></slot></span>
    </template>
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  align-items: flex-start;
  margin-bottom: 16px;
  font-size: 0.95rem;
  line-height: 1.6;
}
.stat-row:last-child { margin-bottom: 0; }

.row-pro { justify-content: flex-start; text-align: left; }
.row-con { justify-content: flex-start; text-align: left; }

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  box-shadow: 0 1px 2px var(--ink-shadow);
}

.badge-pro { 
  background: var(--mc-pro-bg, var(--ink-tip-bg)); 
  color: var(--mc-pro-accent, var(--ink-tip)); 
  border: 1px solid var(--mc-pro-border, var(--ink-line)); 
  margin-right: 12px;
}

.badge-con { 
  background: var(--mc-con-bg, var(--ink-danger-bg)); 
  color: var(--mc-con-accent, var(--ink-danger)); 
  border: 1px solid var(--mc-con-border, var(--ink-line)); 
  margin-right: 12px;
}

.detail-text {
  color: var(--mc-text-main, var(--ink-text));
  flex: 1;
}

:deep(code) {
  background-color: color-mix(in srgb, var(--ink-stroke) 15%, transparent);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 0.85em;
  color: var(--ink-link);
}
:deep(strong), :deep(b) {
  font-weight: 700;
  color: var(--mc-text-title, inherit);
}
</style>
