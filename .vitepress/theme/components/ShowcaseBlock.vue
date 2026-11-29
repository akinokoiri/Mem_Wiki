<template>
  <div class="showcase-block" :class="{ reverse }">
    <div class="showcase-text">
      <slot></slot>
    </div>
    <div
      class="showcase-media"
      :class="{ 'is-interactive': Boolean(video), 'is-paused': isPaused }"
      @click="video && togglePlay()"
    >
      <LazyVideo v-if="video" ref="lazyVideo" :src="video" class="media-video" />
      <div v-else class="media-placeholder">{{ t("视频演示待补充") }}</div>
      <button
        v-if="video"
        type="button"
        class="showcase-playback-btn"
        :class="{ 'is-paused': isPaused }"
        :aria-label="t(isPaused ? '播放演示' : '暂停演示')"
        :aria-pressed="!isPaused"
        @click.stop="togglePlay"
      >
        <svg v-if="isPaused" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M4.5 2.75L13 8l-8.5 5.25V2.75z" />
        </svg>
        <svg v-else width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <rect x="3.5" y="2.75" width="3.2" height="10.5" rx="0.8" />
          <rect x="9.3" y="2.75" width="3.2" height="10.5" rx="0.8" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
const { t } = useWikiLocale()
import LazyVideo from './LazyVideo.vue'
defineProps({
  video: String,
  reverse: Boolean
})
const lazyVideo = ref(null)
const isPaused = computed(() => lazyVideo.value?.isPaused ?? true)
const togglePlay = () => lazyVideo.value?.toggle()
</script>

<style scoped>
.showcase-block {
  display: flex;
  align-items: flex-start;
  gap: 32px;
  margin: 40px 0;
}
.showcase-block.reverse {
  flex-direction: row-reverse;
}
.showcase-text {
  flex: 1;
  min-width: 0;
}
.showcase-text :deep(> :first-child) {
  margin-top: 0;
}
.showcase-media {
  position: relative;
  flex: 1;
  min-width: 0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 10px 20px var(--mem-table-shadow);
  background: var(--mem-bg);
  border: 2px solid var(--mem-heading);
  display: flex;
  justify-content: center;
  align-items: center;
  aspect-ratio: 16 / 9;
}
.showcase-media.is-interactive {
  cursor: pointer;
}
.media-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.showcase-playback-btn {
  position: absolute;
  right: 10px;
  bottom: 10px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid rgb(243 239 230 / 0.32);
  border-radius: 999px;
  background: rgb(17 20 25 / 0.8);
  color: #f3efe6;
  cursor: pointer;
  opacity: 0;
  transition: opacity 150ms ease, background-color 150ms ease, transform 150ms ease;
}
.showcase-media:hover .showcase-playback-btn,
.showcase-media:focus-within .showcase-playback-btn,
.showcase-playback-btn:focus-visible,
.showcase-playback-btn.is-paused {
  opacity: 1;
}
.showcase-playback-btn:hover {
  background: rgb(17 20 25 / 0.94);
}
.showcase-playback-btn:focus-visible {
  outline: 2px solid var(--ink-link, #6fd0d4);
  outline-offset: 2px;
}
@media (hover: none) {
  .showcase-playback-btn {
    opacity: 0.85;
  }
}
@media (prefers-reduced-motion: reduce) {
  .showcase-playback-btn {
    transition: none;
  }
}
.media-placeholder {
  color: var(--mem-text-2);
  font-size: 0.9em;
  padding: 40px;
}
@media (max-width: 768px) {
  .showcase-block, .showcase-block.reverse {
    flex-direction: column;
    gap: 16px;
    margin: 24px 0;
  }
}
</style>
