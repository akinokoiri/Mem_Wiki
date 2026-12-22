<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { withBase } from 'vitepress'
import { observeVideo } from '../visible-video.js'

const props = defineProps({
  src: { type: String, required: true },
  ariaLabel: { type: String, default: '' },
  ariaLabelledby: { type: String, default: '' },
})
const video = ref(null)
const isPaused = ref(true)
let stop
let stopPoster

const syncPaused = () => {
  isPaused.value = video.value ? video.value.paused : true
}

const toggle = () => {
  const element = video.value
  if (!element) return
  if (element.paused) {
    if (!element.getAttribute('src')) element.src = withBase(props.src)
    element.play()?.catch(() => {})
  } else {
    element.pause()
  }
}

// Each clip has a first-frame still in /videos/posters/. It is attached shortly
// before the video scrolls into view, so the page never shows an empty black
// box, yet distant clips still cost nothing on load.
const posterFor = src => {
  const match = src.match(/^\/videos\/([^/]+)\.webm$/)
  return match ? withBase(`/videos/posters/${match[1]}.webp`) : null
}
const watchPoster = () => {
  stopPoster?.()
  const element = video.value
  const poster = posterFor(props.src)
  if (!element || !poster) return
  if (typeof IntersectionObserver === 'undefined') { element.poster = poster; return }
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    element.poster = poster
    observer.disconnect()
  }, { rootMargin: '800px 0px' })
  observer.observe(element)
  stopPoster = () => observer.disconnect()
}
const start = () => {
  stop?.()
  stop = observeVideo(video.value, withBase(props.src))
  watchPoster()
  syncPaused()
}
onMounted(() => {
  video.value?.addEventListener('play', syncPaused)
  video.value?.addEventListener('pause', syncPaused)
  start()
})
watch(() => props.src, start, { flush: 'post' })
onBeforeUnmount(() => {
  video.value?.removeEventListener('play', syncPaused)
  video.value?.removeEventListener('pause', syncPaused)
  stop?.()
  stopPoster?.()
})
defineExpose({ video, isPaused, toggle })
</script>

<template>
  <video
    ref="video"
    preload="none"
    loop
    muted
    playsinline
    :aria-label="ariaLabel || undefined"
    :aria-labelledby="ariaLabelledby || undefined"
  ></video>
</template>
