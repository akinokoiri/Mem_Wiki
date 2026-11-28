<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
import { SECOND_PERSON_META } from '../../data/second-person-meta.js'

const props = defineProps({
  scene: {
    type: String,
    required: true,
    validator: value => value === 'settings' || value === 'detach',
  },
})

const { isEnglish } = useWikiLocale()
const anchor = ref(null)
const visible = ref(false)

const cue = computed(() => SECOND_PERSON_META.cues[props.scene])
const line = computed(() => (isEnglish.value ? cue.value.en : cue.value.zh))
const storageKey = computed(() => `${SECOND_PERSON_META.storagePrefix}${cue.value.storageKey}`)

let observer = null
let showTimer = null
let hideTimer = null
let clearShimmerTimer = null
let waitingForVisible = false
let highlightedEls = []

function clearTimers() {
  clearTimeout(showTimer)
  clearTimeout(hideTimer)
  clearTimeout(clearShimmerTimer)
}

function clearHighlights() {
  for (const { el, cls } of highlightedEls) {
    el.classList.remove(cls)
  }
  highlightedEls = []
}

function findTargets() {
  const host = anchor.value
  if (!host) return []
  const prev = host.previousElementSibling
  if (!prev) return []

  if (props.scene === 'settings') {
    const rows = Array.from(prev.querySelectorAll('tbody tr'))
    const row = rows.find(tr => {
      const firstCell = tr.querySelector('td')
      const text = firstCell?.textContent?.trim() || ''
      return text.includes('第二人引导') || text.includes('Second Person Guidance')
    })
    return row ? [{ el: row, cls: 'sp-shimmer-target' }] : []
  }

  if (props.scene === 'detach') {
    // Highlight only the positive halves ("without dropping items" / "adds no new Soul Shock"),
    // leaving the Soul Rift cost unhighlighted.
    const strongs = Array.from(prev.querySelectorAll('strong')).slice(0, 2)
    return strongs.map(el => ({ el, cls: 'sp-shimmer-inline' }))
  }

  return []
}

function findObserveTarget() {
  const targets = findTargets()
  if (props.scene === 'settings' && targets.length) {
    return targets[0].el
  }
  return anchor.value?.previousElementSibling || anchor.value
}

function hasTriggeredBefore() {
  try {
    return window.localStorage.getItem(storageKey.value) === '1'
  } catch {
    return false
  }
}

function markTriggered() {
  try {
    window.localStorage.setItem(storageKey.value, '1')
  } catch {
    // Ignore storage errors in private browsing / restricted environments.
  }
}

function triggerCue() {
  if (document.visibilityState !== 'visible') {
    waitingForVisible = true
    return
  }
  waitingForVisible = false
  markTriggered()
  clearHighlights()
  clearTimers()

  showTimer = window.setTimeout(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      const targets = findTargets()
      for (const item of targets) {
        item.el.classList.remove(item.cls)
        void item.el.offsetWidth
        item.el.classList.add(item.cls)
        highlightedEls.push(item)
      }
      clearShimmerTimer = window.setTimeout(clearHighlights, 2000)
    }

    visible.value = true
    hideTimer = window.setTimeout(() => {
      visible.value = false
    }, 9000)
  }, 260)
}

function observeOnce() {
  if (!anchor.value || hasTriggeredBefore()) return
  const target = findObserveTarget()
  if (!target) return
  observer?.disconnect()
  observer = new IntersectionObserver(
    entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer?.disconnect()
        observer = null
        triggerCue()
      }
    },
    { threshold: 0.4 }
  )
  observer.observe(target)
}

function onVisibilityChange() {
  if (waitingForVisible && document.visibilityState === 'visible') {
    waitingForVisible = false
    if (!hasTriggeredBefore()) observeOnce()
  }
}

function onReplay() {
  visible.value = false
  waitingForVisible = false
  clearHighlights()
  clearTimers()
  observeOnce()
}

onMounted(() => {
  observeOnce()
  document.addEventListener('visibilitychange', onVisibilityChange)
  window.addEventListener('mem-wiki-sp-replay', onReplay)
})

onUnmounted(() => {
  observer?.disconnect()
  clearTimers()
  clearHighlights()
  document.removeEventListener('visibilitychange', onVisibilityChange)
  window.removeEventListener('mem-wiki-sp-replay', onReplay)
})
</script>

<template>
  <div
    ref="anchor"
    class="sp-voice-slot"
    :class="{ 'is-visible': visible }"
    aria-live="polite"
    :aria-hidden="!visible"
  >
    <div class="sp-voice-slot-inner">
      <p class="sp-voice-line">{{ line }}</p>
    </div>
  </div>
</template>
