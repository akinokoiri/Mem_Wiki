<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  tag: { type: String, default: 'div' },
  role: {
    type: String,
    default: 'status',
    validator: value => value === 'status' || value === 'alert',
  },
  message: { type: String, default: '' },
  debounce: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
  atomic: { type: Boolean, default: true },
  visuallyHidden: { type: Boolean, default: false },
})

const displayedMessage = ref(props.message)
let timer = null

const clearTimer = () => {
  if (timer !== null) {
    clearTimeout(timer)
    timer = null
  }
}

watch(
  () => props.message,
  next => {
    clearTimer()
    if (!props.debounce || props.debounce <= 0) {
      displayedMessage.value = next
      return
    }
    timer = setTimeout(() => {
      timer = null
      displayedMessage.value = next
    }, props.debounce)
  },
)

onBeforeUnmount(clearTimer)

const ariaLive = computed(() => {
  if (!props.active) return 'off'
  return props.role === 'alert' ? 'assertive' : 'polite'
})
</script>

<template>
  <component
    :is="tag"
    :role="role"
    :aria-live="ariaLive"
    :aria-atomic="atomic ? 'true' : undefined"
    :class="{ 'live-status-sr-only': visuallyHidden }"
  >
    <slot :message="displayedMessage">{{ displayedMessage }}</slot>
  </component>
</template>

<style scoped>
.live-status-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: 0 !important;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
</style>
