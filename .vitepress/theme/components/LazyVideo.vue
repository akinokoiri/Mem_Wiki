<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { withBase } from 'vitepress'
import { observeVideo } from '../visible-video.js'

const props = defineProps({ src: { type: String, required: true } })
const video = ref(null)
let stop
const start = () => {
  stop?.()
  stop = observeVideo(video.value, withBase(props.src))
}
onMounted(start)
watch(() => props.src, start, { flush: 'post' })
onBeforeUnmount(() => stop?.())
</script>

<template>
  <video ref="video" preload="none" loop muted playsinline></video>
</template>
