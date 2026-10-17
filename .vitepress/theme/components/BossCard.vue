<template>
  <div :class="['boss-strategy-card', theme + '-theme']">
    <div class="card-main-content">
      <div class="boss-name-row">
        <div class="boss-name">
          <slot name="title">{{ t(title) }}</slot>
        </div>
        <span class="theme-badge">{{ theme === 'moon' ? t('天体机制') : t('暗影机制') }}</span>
      </div>
      
      <div class="boss-key-action">{{ t(keyAction) }}</div>
      
      <div class="boss-guide-content">
        <slot></slot>
      </div>
    </div>
    
    <div v-if="$slots.tucao" class="boss-alert-tucao">
      <slot name="tucao"></slot>
    </div>
  </div>
</template>

<script setup>
import { useWikiLocale } from '../../data/locale.js'
const { t } = useWikiLocale()
defineProps({
  title: {
    type: String,
    required: false,
    default: ''
  },
  theme: {
    type: String,
    default: 'moon' // 'moon' (blue) or 'shadow' (purple)
  },
  keyAction: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.boss-strategy-card {
  /* 统一为羊皮纸生存美学配色 */
  --bc-bg: var(--ink-soft);
  --bc-border: var(--ink-line);
  --bc-text-title: var(--ink-text);
  --bc-text-sub: var(--ink-secondary);
  --bc-text-main: var(--ink-text);
  --bc-panel-bg: var(--ink-surface);
  --bc-shadow: var(--ink-shadow);

  /* 主题特有配色 (月亮/天体) */
  --bc-moon-accent: var(--ink-link);
  --bc-moon-bg: var(--ink-focus-bg);
  
  /* 主题特有配色 (暗影) */
  --bc-shadow-accent: var(--ink-secondary);
  --bc-shadow-bg: var(--ink-soft);

  background: var(--bc-panel-bg);
  border: 1px solid var(--bc-border);
  border-radius: 14px;
  padding: 24px;
  box-shadow: 0 4px 12px var(--bc-shadow);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  height: 100%;
  box-sizing: border-box;
  transition: transform 0.3s ease, border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.3s ease;
}

.boss-strategy-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px var(--bc-shadow);
}

/* 顶部主题细条，进行柔和化改造 */
.boss-strategy-card.moon-theme {
  border-top: 4px solid var(--bc-moon-accent);
}

.boss-strategy-card.moon-theme:hover {
  border-color: var(--bc-moon-accent);
}

.boss-strategy-card.shadow-theme {
  border-top: 4px solid var(--bc-shadow-accent);
}

.boss-strategy-card.shadow-theme:hover {
  border-color: var(--bc-shadow-accent);
}

.boss-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.boss-name {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--bc-text-title);
  font-family: "Georgia", serif;
}

.theme-badge {
  font-size: 0.7rem;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
}

.moon-theme .theme-badge {
  background: var(--bc-moon-bg);
  color: var(--bc-moon-accent);
}

.shadow-theme .theme-badge {
  background: var(--bc-shadow-bg);
  color: var(--bc-shadow-accent);
}

.boss-key-action {
  font-size: 0.85rem;
  padding: 6px 12px;
  border-radius: 6px;
  margin-bottom: 18px;
  display: inline-block;
  font-weight: 700;
  border: 1px solid var(--bc-border);
}

.moon-theme .boss-key-action {
  color: var(--bc-moon-accent);
  background: var(--bc-moon-bg);
  border-color: color-mix(in srgb, var(--bc-moon-accent) 25%, transparent);
}

.shadow-theme .boss-key-action {
  color: var(--bc-shadow-accent);
  background: var(--bc-shadow-bg);
  border-color: color-mix(in srgb, var(--bc-shadow-accent) 25%, transparent);
}

.boss-guide-content {
  flex-grow: 1;
}

.boss-guide-content :deep(ul) {
  margin: 0 !important;
  padding: 0 !important;
  list-style: none !important;
}

.boss-guide-content :deep(li) {
  margin-bottom: 10px;
  line-height: 1.6;
  font-size: 0.92rem;
  color: var(--bc-text-main);
  position: relative;
  padding-left: 18px !important;
}

.boss-guide-content :deep(li::before) {
  content: "✦";
  position: absolute;
  left: 0;
  font-size: 0.85rem;
}

.moon-theme .boss-guide-content :deep(li::before) {
  color: var(--bc-moon-accent);
}

.shadow-theme .boss-guide-content :deep(li::before) {
  color: var(--bc-shadow-accent);
}

.boss-guide-content :deep(strong) {
  color: var(--bc-text-title);
  font-weight: 700;
}

.boss-alert-tucao {
  margin-top: 20px;
  padding: 12px 14px;
  background: var(--bc-bg);
  border-left: 3px solid var(--bc-text-title);
  font-size: 0.85rem;
  color: var(--bc-text-sub);
  border-radius: 0 8px 8px 0;
  line-height: 1.5;
}

.boss-alert-tucao :deep(strong) {
  color: var(--bc-text-title);
}

.boss-alert-tucao :deep(code) {
  font-size: 0.85em;
  background-color: color-mix(in srgb, var(--ink-stroke) 15%, transparent);
  padding: 2px 4px;
  border-radius: 4px;
}
</style>
