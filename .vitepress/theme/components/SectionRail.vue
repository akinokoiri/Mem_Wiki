<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import MobileContents from './MobileContents.vue'
import { getScrollOffset } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
import { focusProgrammatically } from '../focus-utils.js'

const { t } = useWikiLocale()

const props = defineProps({
  items: { type: Array, required: true }, // [{ id, label }]
  label: { type: String, default: '本页导航' },
})

const railRef = ref(null)
const activeId = ref(props.items[0]?.id || '')
const activeSub = ref(null) // { id, label } | null
const progress = ref(0)
const isStuck = ref(false)
let raf = 0
let outlineObserver = null
let docEl = null
let outlineEl = null
let sectionEls = []
let h3BySection = []
let headingById = new Map()
let stickyTop = 0
let cacheDirty = false

const activeIndex = computed(() => {
  const idx = props.items.findIndex(item => item.id === activeId.value)
  return idx >= 0 ? idx : 0
})

const activeItem = computed(() => props.items[activeIndex.value] || props.items[0] || null)

const setActiveSub = (id, label) => {
  if (!label) {
    if (activeSub.value !== null) activeSub.value = null
    return
  }
  const cur = activeSub.value
  if (cur && cur.id === id && cur.label === label) return
  activeSub.value = { id, label }
}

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

const findSectionIndex = (targetHeading, targetEl = targetHeading) => {
  let curIdx = -1
  for (let i = 0; i < sectionEls.length; i++) {
    const el = sectionEls[i]
    if (!el) continue
    if (el === targetHeading || el === targetEl) return i
    if (el.compareDocumentPosition(targetHeading) & Node.DOCUMENT_POSITION_FOLLOWING) {
      curIdx = i
    }
  }
  return curIdx
}

const refreshCache = () => {
  cacheDirty = false
  if (typeof window === 'undefined' || typeof document === 'undefined') return

  docEl = railRef.value?.closest('.vp-doc') || document.querySelector('.vp-doc')
  const nextOutlineEl = document.querySelector('.VPDocAsideOutline')
  if (nextOutlineEl !== outlineEl) {
    outlineEl = nextOutlineEl
    outlineObserver?.disconnect()
    outlineObserver = null
    if (outlineEl && typeof MutationObserver !== 'undefined') {
      outlineObserver = new MutationObserver(onScroll)
      outlineObserver.observe(outlineEl, { attributes: true, subtree: true, attributeFilter: ['class'] })
    }
  }

  sectionEls = props.items.map(item => resolveSectionEl(item.id))
  h3BySection = props.items.map(() => [])
  headingById = new Map()

  for (let i = 0; i < sectionEls.length; i++) {
    const el = sectionEls[i]
    if (!el) continue
    const itemId = props.items[i]?.id || ''
    const isH3 = el.tagName === 'H3'
    const entry = {
      el,
      sectionIdx: i,
      id: el.id || itemId,
      label: isH3 ? extractHeadingText(el) : '',
      isH3,
    }
    if (itemId) headingById.set(itemId, entry)
    if (el.id && el.id !== itemId) headingById.set(el.id, entry)
  }

  if (docEl) {
    const headings = Array.from(docEl.querySelectorAll('h3[id]')).filter(h => h.querySelector('.header-anchor'))
    for (const h of headings) {
      const sectionIdx = findSectionIndex(h)
      const id = h.id || h.querySelector('[id]')?.id || ''
      const entry = {
        el: h,
        sectionIdx,
        id,
        label: extractHeadingText(h),
        isH3: true,
      }
      if (sectionIdx >= 0) h3BySection[sectionIdx].push(entry)
      if (h.id && !headingById.has(h.id)) headingById.set(h.id, entry)
      if (id && id !== h.id && !headingById.has(id)) headingById.set(id, entry)
    }
  }

  stickyTop = railRef.value ? (parseFloat(window.getComputedStyle(railRef.value).top) || 0) : 0
}

const syncFromOutline = () => {
  const activeLink = outlineEl ? outlineEl.querySelector('.outline-link.active') : null
  const href = activeLink?.getAttribute('href')
  if (!href || !href.startsWith('#')) return false
  let hashId = ''
  try {
    hashId = decodeURIComponent(href.slice(1))
  } catch {
    hashId = href.slice(1)
  }

  let entry = headingById.get(hashId)
  if (entry === undefined) {
    const targetEl = document.getElementById(hashId)
    if (!targetEl) {
      headingById.set(hashId, null)
      return false
    }
    const targetHeading = targetEl.closest('h2, h3') || targetEl
    const sectionIdx = findSectionIndex(targetHeading, targetEl)
    const isH3 = targetHeading.tagName === 'H3'
    entry = {
      el: targetHeading,
      sectionIdx,
      id: targetHeading.id || hashId,
      label: isH3 ? extractHeadingText(targetHeading) : '',
      isH3,
    }
    headingById.set(hashId, entry)
  }
  if (!entry || entry.sectionIdx < 0) return false

  activeId.value = props.items[entry.sectionIdx]?.id || ''
  if (entry.isH3) {
    const text = entry.label || (activeLink.textContent || '').trim()
    setActiveSub(text ? (entry.id || hashId) : '', text)
  } else {
    setActiveSub('', '')
  }
  return true
}

const updateActive = () => {
  raf = 0
  if (typeof window === 'undefined' || typeof document === 'undefined') return

  if (window.innerWidth < 1280) return
  if (cacheDirty) refreshCache()

  const baseThreshold = Math.max(getScrollOffset() + 12, 112)
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
  const threshold = atBottom ? Math.max(baseThreshold, window.innerHeight * 0.65) : baseThreshold

  if (!syncFromOutline()) {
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

    let subEntry = null
    if (docEl && curEl && curEl.getBoundingClientRect().top <= threshold) {
      const headings = h3BySection[curIdx] || []
      for (const entry of headings) {
        if (entry.el.offsetParent === null) continue
        if (entry.el.getBoundingClientRect().top <= threshold) {
          if (entry.label) subEntry = entry
        } else {
          break
        }
      }
    }
    setActiveSub(subEntry?.id || '', subEntry?.label || '')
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
    isStuck.value = window.scrollY > 100 && railRef.value.getBoundingClientRect().top <= stickyTop + 2
  }
}

const onScroll = () => {
  if (!raf) raf = requestAnimationFrame(updateActive)
}

const onResize = () => {
  cacheDirty = true
  onScroll()
}

const jumpTo = (id) => {
  if (!id) return
  const el = document.getElementById(id)
  if (!el) return
  const target = el.closest?.('h2, h3, h4') || el
  const offset = 112
  const top = window.scrollY + el.getBoundingClientRect().top - offset
  const nextHash = `#${encodeURIComponent(id)}`
  if (typeof window.history?.pushState === 'function') {
    let currentHashId = ''
    try {
      currentHashId = decodeURIComponent((window.location?.hash || '').slice(1))
    } catch {
      currentHashId = (window.location?.hash || '').slice(1)
    }
    if (currentHashId !== id) {
      window.history.pushState(null, '', nextHash)
    }
  }
  window.scrollTo({
    top: Math.max(0, top),
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  })
  focusProgrammatically(target, { preventScroll: true })
}

watch(() => props.items, () => nextTick(() => {
  refreshCache()
  updateActive()
}))

onMounted(() => {
  refreshCache()
  updateActive()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  outlineObserver?.disconnect()
  outlineObserver = null
  docEl = null
  outlineEl = null
  sectionEls = []
  h3BySection = []
  headingById.clear()
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <MobileContents :items="items" />
  <div
    ref="railRef"
    class="section-rail"
    :class="{ 'is-stuck': isStuck }"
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

      <div class="section-rail-meter" aria-hidden="true">
        <span class="section-rail-fill" :style="{ transform: `scaleX(${progress.toFixed(4)})` }" />
      </div>
    </div>
  </div>
</template>
