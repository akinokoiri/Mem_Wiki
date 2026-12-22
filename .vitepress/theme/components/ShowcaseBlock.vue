<template>
  <div class="showcase-block" :class="{ reverse }">
    <div ref="textRef" class="showcase-text">
      <slot></slot>
    </div>
    <div
      class="showcase-media"
      :class="{ 'is-interactive': Boolean(video), 'is-paused': isPaused }"
      @click="video && togglePlay()"
    >
      <LazyVideo
        v-if="video"
        ref="lazyVideo"
        :src="video"
        :aria-label="resolvedVideoLabel"
        :aria-labelledby="resolvedVideoLabelledby"
        class="media-video"
      />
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
import { computed, onMounted, onUpdated, ref, useId, useSlots } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
import LazyVideo from './LazyVideo.vue'

const { t } = useWikiLocale()
const slots = useSlots()

const props = defineProps({
  video: String,
  reverse: Boolean,
  videoLabel: { type: String, default: '' },
})

const textRef = ref(null)
const lazyVideo = ref(null)
const mountedHeadingId = ref('')
const fallbackHeadingId = `showcase-heading-${useId()}`

const findHeadingId = (vnodes) => {
  if (!Array.isArray(vnodes)) return ''
  for (const vnode of vnodes) {
    if (!vnode || typeof vnode !== 'object') continue
    if (typeof vnode.type === 'string' && /^h[1-6]$/i.test(vnode.type)) {
      const id = vnode.props?.id
      if (typeof id === 'string' && id.trim()) return id.trim()
    }
    if (typeof vnode.children === 'string') {
      const match = vnode.children.match(/<h[1-6]\b[^>]*\bid=(["'])([^"']+)\1/i)
      if (match?.[2]) return match[2].trim()
    }
    if (Array.isArray(vnode.children)) {
      const nested = findHeadingId(vnode.children)
      if (nested) return nested
    }
  }
  return ''
}

const syncHeadingId = () => {
  const heading = textRef.value?.querySelector?.('h1, h2, h3, h4, h5, h6')
  if (!heading) {
    mountedHeadingId.value = ''
    return
  }
  if (!heading.id) heading.id = fallbackHeadingId
  mountedHeadingId.value = heading.id
}

onMounted(syncHeadingId)
onUpdated(syncHeadingId)

const resolvedVideoLabel = computed(() => {
  const trimmed = props.videoLabel.trim()
  return trimmed ? t(trimmed) : undefined
})

const resolvedVideoLabelledby = computed(() => {
  if (resolvedVideoLabel.value) return undefined
  return mountedHeadingId.value || findHeadingId(slots.default?.()) || undefined
})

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
