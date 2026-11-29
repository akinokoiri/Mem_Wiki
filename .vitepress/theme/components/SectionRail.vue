<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { getScrollOffset } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'

const { t } = useWikiLocale()

const props = defineProps({
  items: { type: Array, required: true }, // [{ id, label }]
  label: { type: String, default: '本页导航' },
})

const railRef = ref(null)
const trackRef = ref(null)
const activeId = ref(props.items[0]?.id || '')
const activeSub = ref(null) // { id, label } | null
const progress = ref(0)
const isStuck = ref(false)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)
let raf = 0
let outlineObserver = null

const activeIndex = computed(() => {
  const idx = props.items.findIndex(item => item.id === activeId.value)
  return idx >= 0 ? idx : 0
})

const activeItem = computed(() => props.items[activeIndex.value] || props.items[0] || null)

const extractHeadingText = (el) => {
  if (!el) return ''
  const clone = el.cloneNode(true)
  clone.querySelectorAll('.header-anchor, .dst-anchor').forEach(node => node.remove())
  return (clone.textContent || '')
    .replace(/\u200b/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const resolveSectionEl = (id) => {
  const el = document.getElementById(id)
  if (!el) return null
  return el.closest('h2') || el
}

const updateTrackFade = () => {
  const track = trackRef.value
  if (!track || track.offsetParent === null) {
    canScrollLeft.value = false
    canScrollRight.value = false
    return
  }
  canScrollLeft.value = track.scrollLeft > 2
  canScrollRight.value = track.scrollLeft + track.clientWidth < track.scrollWidth - 2
}

const syncActivePill = () => {
  const track = trackRef.value
  if (!track || track.offsetParent === null) {
    updateTrackFade()
    return
  }
  const pill = track.querySelector('.section-rail-link.is-active')
  if (pill) {
    const padLeft = pill.offsetLeft > 8 ? 24 : 8
    const padRight = 28
    const pillLeft = pill.offsetLeft
    const pillRight = pillLeft + pill.offsetWidth
    if (pillLeft - padLeft < track.scrollLeft) {
      track.scrollLeft = Math.max(0, pillLeft - padLeft)
    } else if (pillRight + padRight > track.scrollLeft + track.clientWidth) {
      track.scrollLeft = pillRight + padRight - track.clientWidth
    }
  }
  updateTrackFade()
}

const syncFromOutline = (sectionEls) => {
  if (window.innerWidth < 1280) return false
  const activeLink = document.querySelector('.VPDocAsideOutline .outline-link.active')
  const href = activeLink?.getAttribute('href')
  if (!href || !href.startsWith('#')) return false
  let hashId = ''
  try {
    hashId = decodeURIComponent(href.slice(1))
  } catch {
    hashId = href.slice(1)
  }
  const targetEl = document.getElementById(hashId)
  if (!targetEl) return false
  const targetHeading = targetEl.closest('h2, h3') || targetEl

  let curIdx = -1
  for (let i = 0; i < sectionEls.length; i++) {
    const el = sectionEls[i]
    if (!el) continue
    if (el === targetHeading || el === targetEl) {
      curIdx = i
      break
    }
    if (el.compareDocumentPosition(targetHeading) & Node.DOCUMENT_POSITION_FOLLOWING) {
      curIdx = i
    }
  }
  if (curIdx < 0) return false

  activeId.value = props.items[curIdx]?.id || ''
  if (targetHeading.tagName === 'H3') {
    const text = extractHeadingText(targetHeading) || (activeLink.textContent || '').trim()
    activeSub.value = text ? { id: targetHeading.id || hashId, label: text } : null
  } else {
    activeSub.value = null
  }
  return true
}

const updateActive = () => {
  raf = 0
  if (typeof window === 'undefined' || typeof document === 'undefined') return

  const isNarrow = window.innerWidth < 960
  const vpOffset = typeof getScrollOffset === 'function' ? getScrollOffset() : 112
  const baseThreshold = isNarrow ? 112 : Math.max(vpOffset + 12, 112)
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
  const threshold = atBottom ? Math.max(baseThreshold, window.innerHeight * 0.65) : baseThreshold

  const sectionEls = props.items.map(item => resolveSectionEl(item.id))
  const docEl = railRef.value?.closest('.vp-doc') || document.querySelector('.vp-doc')

  if (!syncFromOutline(sectionEls)) {
    let curIdx = 0
    for (let i = 0; i < sectionEls.length; i++) {
      const el = sectionEls[i]
      if (!el) continue
      if (el.getBoundingClientRect().top <= threshold) curIdx = i
      else break
    }

    activeId.value = props.items[curIdx]?.id || ''

    // Track active H3 inside the current H2 section
    const curEl = sectionEls[curIdx]
    const nextEl = sectionEls.slice(curIdx + 1).find(Boolean) || null

    let sub = null
    if (docEl && curEl && curEl.getBoundingClientRect().top <= threshold) {
      const headings = Array.from(docEl.querySelectorAll('h3[id]')).filter(h => h.querySelector('.header-anchor'))
      for (const h of headings) {
        if (h.offsetParent === null) continue
        const afterCur = Boolean(curEl.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING)
        if (!afterCur) continue
        if (nextEl) {
          const beforeNext = Boolean(h.compareDocumentPosition(nextEl) & Node.DOCUMENT_POSITION_FOLLOWING)
          if (!beforeNext) break
        }
        if (h.getBoundingClientRect().top <= threshold) {
          const text = extractHeadingText(h)
          if (text) {
            sub = {
              id: h.id || h.querySelector('[id]')?.id || '',
              label: text,
            }
          }
        } else {
          break
        }
      }
    }
    activeSub.value = sub
  }

  // Reading progress across the article
  if (docEl) {
    const docRect = docEl.getBoundingClientRect()
    const docTop = window.scrollY + docRect.top
    const docBottom = docTop + docRect.height
    const maxScroll = Math.max(1, docBottom - window.innerHeight)
    if (atBottom) {
      progress.value = 1
    } else {
      const ratio = (window.scrollY - docTop + 80) / Math.max(1, maxScroll - docTop + 80)
      progress.value = Math.min(1, Math.max(0, ratio))
    }
  }

  if (railRef.value) {
    const stickyTop = parseFloat(window.getComputedStyle(railRef.value).top) || 0
    const stuckThreshold = window.innerWidth >= 960 ? 100 : 24
    isStuck.value = window.scrollY > stuckThreshold && railRef.value.getBoundingClientRect().top <= stickyTop + 2
  }
}

const onScroll = () => {
  if (!raf) raf = requestAnimationFrame(updateActive)
}

const onResize = () => {
  onScroll()
  updateTrackFade()
}

const jumpTo = (id) => {
  if (!id) return
  const el = document.getElementById(id)
  if (!el) return
  const offset = window.innerWidth < 960 ? 64 : 112
  const top = window.scrollY + el.getBoundingClientRect().top - offset
  window.scrollTo({
    top: Math.max(0, top),
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  })
}

watch(activeId, () => {
  nextTick(syncActivePill)
})

watch(
  () => props.items,
  () => {
    activeId.value = props.items[0]?.id || ''
    activeSub.value = null
    nextTick(() => {
      updateActive()
      syncActivePill()
    })
  },
)

onMounted(() => {
  updateActive()
  nextTick(() => {
    syncActivePill()
    updateTrackFade()
  })
  document.fonts?.ready?.then(() => updateTrackFade())
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  const outlineEl = document.querySelector('.VPDocAsideOutline')
  if (outlineEl && typeof MutationObserver !== 'undefined') {
    outlineObserver = new MutationObserver(onScroll)
    outlineObserver.observe(outlineEl, { attributes: true, subtree: true, attributeFilter: ['class'] })
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  outlineObserver?.disconnect()
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <nav
    ref="railRef"
    class="section-rail"
    :class="{ 'is-stuck': isStuck }"
    :aria-label="t(label)"
  >
    <div class="section-rail-surface">
      <!-- Wide screens (>=1280px, where VitePress right-hand outline is visible): compact current heading + reading progress, revealed only once scrolled past page title -->
      <div v-if="activeItem" class="section-rail-heading-bar">
        <div class="section-rail-crumbs">
          <span class="section-rail-indicator" aria-hidden="true" />
          <a
            :href="`#${activeItem.id}`"
            class="section-rail-chapter"
            :class="{ 'is-current': !activeSub }"
            @click.prevent="jumpTo(activeItem.id)"
          >
            {{ t(activeItem.label) }}
          </a>
          <template v-if="activeSub">
            <span class="section-rail-sep" aria-hidden="true">›</span>
            <a
              v-if="activeSub.id"
              :href="`#${activeSub.id}`"
              class="section-rail-sub"
              aria-current="location"
              @click.prevent="jumpTo(activeSub.id)"
            >
              {{ activeSub.label }}
            </a>
            <span v-else class="section-rail-sub" aria-current="location">
              {{ activeSub.label }}
            </span>
          </template>
        </div>
        <span class="section-rail-counter" aria-hidden="true">
          {{ activeIndex + 1 }} / {{ items.length }}
        </span>
      </div>

      <!-- Narrow screens (<1280px, where VitePress hides the right-hand outline): horizontal jump pills -->
      <div
        ref="trackRef"
        class="section-rail-track"
        :class="{ 'can-scroll-left': canScrollLeft, 'can-scroll-right': canScrollRight }"
        role="list"
        @scroll.passive="updateTrackFade"
      >
        <a
          v-for="item in items"
          :key="item.id"
          :href="`#${item.id}`"
          role="listitem"
          class="section-rail-link"
          :class="{ 'is-active': activeId === item.id }"
          :aria-current="activeId === item.id ? 'location' : undefined"
          @click.prevent="jumpTo(item.id)"
        >
          {{ t(item.label) }}
        </a>
      </div>

      <div class="section-rail-meter" aria-hidden="true">
        <span class="section-rail-fill" :style="{ transform: `scaleX(${progress.toFixed(4)})` }" />
      </div>
    </div>
  </nav>
</template>
