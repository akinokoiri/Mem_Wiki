<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { withBase } from 'vitepress'
import { observeVideo } from '../visible-video.js'

const props = defineProps({ src: { type: String, required: true } })
const video = ref(null)
let stop
let stopPoster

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
}
onMounted(start)
watch(() => props.src, start, { flush: 'post' })
onBeforeUnmount(() => { stop?.(); stopPoster?.() })
</script>

<template>
  <video ref="video" preload="none" loop muted playsinline></video>
</template>
