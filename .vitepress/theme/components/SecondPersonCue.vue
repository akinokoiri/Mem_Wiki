<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
import { SECOND_PERSON_META } from '../../data/second-person-meta.js'

const props = defineProps({
  scene: {
    type: String,
    required: true,
    validator: value => value === 'settings' || value === 'detach' || value === 'yue',
  },
})

const { isEnglish } = useWikiLocale()
const anchor = ref(null)
const visible = ref(false)
const revealedOnce = ref(false)

const isInteractiveYue = computed(() => props.scene === 'yue')
const cue = computed(() => SECOND_PERSON_META.cues[props.scene])
const line = computed(() => (isEnglish.value ? cue.value.en : cue.value.zh))
const shouldRenderLine = computed(() => !isInteractiveYue.value || revealedOnce.value)
const storageKey = computed(() => `${SECOND_PERSON_META.storagePrefix}${cue.value.storageKey}`)

let observer = null
let showTimer = null
let hideTimer = null
let clearShimmerTimer = null
let hoverTimer = null
let waitingForVisible = false
let highlightedEls = []
let boundCleanup = []

function clearTimers() {
  clearTimeout(showTimer)
  clearTimeout(hideTimer)
  clearTimeout(clearShimmerTimer)
  clearTimeout(hoverTimer)
}

function clearHighlights() {
  for (const { el, cls } of highlightedEls) {
    el.classList.remove(cls)
  }
  highlightedEls = []
}

function clearBoundListeners() {
  for (const fn of boundCleanup) fn()
  boundCleanup = []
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
      return text.includes('第二人引导') || /second[- ]person guidance/i.test(text)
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

function findYueScope() {
  const host = anchor.value
  if (!host) return null
  return host.closest('.yue-combat') || host.parentElement
}

function activateYueCue() {
  const scope = findYueScope()
  if (!scope) return
  revealedOnce.value = true
  visible.value = true

  const heimu = scope.querySelector('.sp-yue-heimu')
  if (heimu) {
    heimu.classList.add('is-revealed')
    heimu.setAttribute('aria-expanded', 'true')
  }
  const trigger = scope.querySelector('.sp-yue-trigger')
  if (trigger) {
    trigger.classList.add('is-activated')
    trigger.setAttribute('aria-expanded', 'true')
  }

  clearHighlights()
  clearTimeout(clearShimmerTimer)

  const targets = Array.from(scope.querySelectorAll('.sp-yue-target'))
  for (const el of targets) {
    el.classList.add('is-ringed')
  }

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (!reduced) {
    for (const el of targets) {
      el.classList.remove('is-ringing')
      void el.offsetWidth
      el.classList.add('is-ringing')
      highlightedEls.push({ el, cls: 'is-ringing' })
    }
    clearShimmerTimer = window.setTimeout(clearHighlights, 1900)
  }
}

function setupYueInteractive() {
  clearBoundListeners()
  const scope = findYueScope()
  if (!scope) return

  const trigger = scope.querySelector('.sp-yue-trigger')
  const heimu = scope.querySelector('.sp-yue-heimu')
  const interactiveEls = [trigger, heimu].filter(Boolean)

  for (const el of interactiveEls) {
    el.setAttribute('aria-expanded', visible.value ? 'true' : 'false')
    const onClick = event => {
      event.preventDefault()
      activateYueCue()
    }
    const onKeydown = event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        activateYueCue()
      }
    }
    el.addEventListener('click', onClick)
    el.addEventListener('keydown', onKeydown)
    boundCleanup.push(() => {
      el.removeEventListener('click', onClick)
      el.removeEventListener('keydown', onKeydown)
    })
  }

  if (heimu) {
    const onPointerEnter = event => {
      if (event.pointerType === 'touch' || visible.value) return
      clearTimeout(hoverTimer)
      hoverTimer = window.setTimeout(() => {
        activateYueCue()
      }, 320)
    }
    const onPointerLeave = () => {
      clearTimeout(hoverTimer)
    }
    heimu.addEventListener('pointerenter', onPointerEnter)
    heimu.addEventListener('pointerleave', onPointerLeave)
    boundCleanup.push(() => {
      heimu.removeEventListener('pointerenter', onPointerEnter)
      heimu.removeEventListener('pointerleave', onPointerLeave)
    })
  }
}

function resetYueCue() {
  const scope = findYueScope()
  visible.value = false
  clearHighlights()
  clearTimers()
  if (!scope) return
  const heimu = scope.querySelector('.sp-yue-heimu')
  if (heimu) {
    heimu.classList.remove('is-revealed')
    heimu.setAttribute('aria-expanded', 'false')
  }
  const trigger = scope.querySelector('.sp-yue-trigger')
  if (trigger) {
    trigger.classList.remove('is-activated')
    trigger.setAttribute('aria-expanded', 'false')
  }
  for (const el of scope.querySelectorAll('.sp-yue-target')) {
    el.classList.remove('is-ringed', 'is-ringing')
  }
}

function onReplay() {
  if (isInteractiveYue.value) {
    resetYueCue()
    return
  }
  visible.value = false
  waitingForVisible = false
  clearHighlights()
  clearTimers()
  observeOnce()
}

onMounted(() => {
  if (isInteractiveYue.value) {
    setupYueInteractive()
  } else {
    observeOnce()
    document.addEventListener('visibilitychange', onVisibilityChange)
  }
  window.addEventListener('mem-wiki-sp-replay', onReplay)
})

onUnmounted(() => {
  observer?.disconnect()
  clearBoundListeners()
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
      <p v-if="shouldRenderLine" class="sp-voice-line">{{ line }}</p>
    </div>
  </div>
</template>
