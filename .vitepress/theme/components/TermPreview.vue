<template>
  <Teleport to="body">
    <aside v-if="preview" ref="panel" id="term-preview-panel" tabindex="-1"
      class="term-preview" :data-placement="placement" :style="position"
      role="dialog" aria-labelledby="term-preview-title" aria-describedby="term-preview-summary"
      @pointerenter="onPanelPointerEnter" @pointerleave="onPanelPointerLeave"
      @focusin="cancelClose" @focusout="onFocusOut">
      <div class="term-preview-content">
        <div class="term-preview-heading">
          <strong id="term-preview-title">{{ previewLabel }}</strong>
          <button type="button" :aria-label="t('关闭词条预览', 'Close term preview')" @click="dismiss">×</button>
        </div>
        <p id="term-preview-summary">{{ previewDescription }}</p>
        <a v-if="preview.href" :href="withBase(localizeLink(preview.href))" @click="followLink">{{ t('查看详情', 'View details') }} <span aria-hidden="true">→</span></a>
      </div>
    </aside>
  </Teleport>
</template>

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { computed, watch } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
import { termTranslations } from '../../data/terms-en.js'
import { aliasMap } from './icons.js'
const { isEnglish, t, localizeLink } = useWikiLocale()
import { TERM_PREVIEW_EVENT } from '../term-preview-events.js'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'summary',
  'iframe',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable]:not([contenteditable="false"])',
].join(', ')

let termPreviewsPromise = null
let termPreviewsEnPromise = null
const termDescriptionsEn = ref(null)

const loadTermPreviews = () => {
  if (!termPreviewsPromise) {
    termPreviewsPromise = import('../../data/term-previews.js').catch(error => {
      termPreviewsPromise = null
      throw error
    })
  }
  return termPreviewsPromise
}
const loadTermPreviewsEn = () => {
  if (!termPreviewsEnPromise) {
    termPreviewsEnPromise = import('../../data/term-previews-en.js')
      .then(mod => {
        termDescriptionsEn.value = mod.termDescriptionsEn
        return mod.termDescriptionsEn
      })
      .catch(error => {
        termPreviewsEnPromise = null
        throw error
      })
  }
  return termPreviewsEnPromise
}

const route = useRoute()
const preview = ref(null)
const previewLabel = computed(() => isEnglish.value ? termTranslations[preview.value?.term] || preview.value?.term : t(preview.value?.term))
const previewDescription = computed(() => {
  if (!isEnglish.value) return preview.value?.description
  const enDescriptions = termDescriptionsEn.value
  return enDescriptions?.[preview.value?.term] || enDescriptions?.[aliasMap[preview.value?.term]] || preview.value?.description
})
const panel = ref(null)
const position = ref({})
const placement = ref('bottom')
let anchor = null
let openTimer = null
let closeTimer = null
let pointerInside = false
let suppressFocus = false
let showRequestId = 0

const findTerm = target => target instanceof Element ? target.closest('[data-term-preview]') : null
const cancelClose = () => { clearTimeout(closeTimer); closeTimer = null }
const clearAnchorAria = element => {
  if (!element) return
  element.removeAttribute('aria-describedby')
  element.removeAttribute('aria-controls')
  if (element.tagName === 'BUTTON') element.setAttribute('aria-expanded', 'false')
  else element.removeAttribute('aria-expanded')
}
const isTabbable = element => {
  if (!(element instanceof HTMLElement)) return false
  if (element.tabIndex < 0) return false
  if (element.closest('[inert], [hidden]')) return false
  const closedDetails = element.closest('details:not([open])')
  if (closedDetails) {
    const summary = element.closest('summary')
    if (!summary || summary.parentElement !== closedDetails) return false
  }
  if (element.getClientRects().length === 0) return false
  return getComputedStyle(element).visibility !== 'hidden'
}
const getFocusableElements = root => {
  if (!root) return []
  return [...root.querySelectorAll(FOCUSABLE_SELECTOR)].filter(isTabbable)
}
const findNextTabbableAfter = (origin, excludeRoot) => {
  if (!origin) return null
  const candidates = document.querySelectorAll(FOCUSABLE_SELECTOR)
  for (const candidate of candidates) {
    if (candidate === origin || origin.contains(candidate)) continue
    if (excludeRoot?.contains(candidate)) continue
    if (!(origin.compareDocumentPosition(candidate) & Node.DOCUMENT_POSITION_FOLLOWING)) continue
    if (isTabbable(candidate)) return candidate
  }
  return null
}
const hide = () => {
  showRequestId++
  clearTimeout(openTimer)
  cancelClose()
  preview.value = null
  clearAnchorAria(anchor)
  anchor = null
  pointerInside = false
}
const dismiss = () => {
  const previous = anchor
  const shouldRestore = Boolean(previous) && (
    panel.value?.contains(document.activeElement) || document.activeElement === previous
  )
  hide()
  if (shouldRestore) {
    suppressFocus = true
    previous.focus({ preventScroll: true })
    suppressFocus = false
  }
}
const scheduleClose = () => {
  clearTimeout(openTimer)
  cancelClose()
  closeTimer = setTimeout(() => {
    if (!pointerInside && !panel.value?.contains(document.activeElement) && document.activeElement !== anchor) hide()
  }, 280)
}
const onPanelPointerEnter = () => {
  pointerInside = true
  cancelClose()
}
const onPanelPointerLeave = () => {
  pointerInside = false
  scheduleClose()
}
const updatePosition = () => {
  if (!anchor || !panel.value) return
  const bounds = anchor.getBoundingClientRect()
  const width = panel.value.offsetWidth
  const height = panel.value.offsetHeight
  const viewport = window.visualViewport
  const leftEdge = viewport?.offsetLeft || 0
  const topEdge = viewport?.offsetTop || 0
  const rightEdge = leftEdge + (viewport?.width || window.innerWidth)
  const bottomEdge = topEdge + (viewport?.height || window.innerHeight)
  const left = Math.max(leftEdge + 12, Math.min(bounds.left, rightEdge - width - 12))
  const below = bounds.bottom + 8
  const fitsBelow = below + height <= bottomEdge - 12
  placement.value = fitsBelow ? 'bottom' : 'top'
  const top = fitsBelow ? below : Math.max(topEdge + 12, bounds.top - height - 8)
  position.value = { left: `${left}px`, top: `${top}px` }
}
const show = async (element, { moveFocus = false } = {}) => {
  clearTimeout(openTimer)
  cancelClose()
  const requestId = ++showRequestId
  const termKey = element?.dataset?.termPreview
  if (!termKey) return
  if (anchor !== element) clearAnchorAria(anchor)
  anchor = element
  let termPreviewsMod
  try {
    const loads = [loadTermPreviews()]
    if (isEnglish.value) loads.push(loadTermPreviewsEn())
    ;[termPreviewsMod] = await Promise.all(loads)
  } catch {
    if (requestId === showRequestId && anchor === element) anchor = null
    return
  }
  if (requestId !== showRequestId || !element.isConnected) return
  const definition = termPreviewsMod.getTermPreview(termKey)
  if (!definition) {
    if (anchor === element) anchor = null
    return
  }
  anchor.setAttribute('aria-describedby', 'term-preview-summary')
  anchor.setAttribute('aria-controls', 'term-preview-panel')
  anchor.setAttribute('aria-expanded', 'true')
  preview.value = definition
  await nextTick()
  if (requestId !== showRequestId || anchor !== element || !preview.value) return
  updatePosition()
  if (moveFocus) panel.value?.focus({ preventScroll: true })
}
const onPointerOver = event => {
  if (event.pointerType === 'touch') return
  const element = findTerm(event.target)
  if (!element || element.contains(event.relatedTarget)) return
  cancelClose()
  clearTimeout(openTimer)
  pointerInside = true
  openTimer = setTimeout(() => show(element), 240)
}
const onPointerOut = event => {
  const element = findTerm(event.target)
  if (!element || element.contains(event.relatedTarget)) return
  if (panel.value?.contains(event.relatedTarget)) {
    pointerInside = true
    cancelClose()
    return
  }
  pointerInside = false
  scheduleClose()
}
const onFocusIn = event => {
  if (suppressFocus) return
  const element = findTerm(event.target)
  if (element) show(element)
}
const onFocusOut = event => {
  if (panel.value?.contains(event.relatedTarget) || event.relatedTarget === anchor) return
  scheduleClose()
}
const onPointerDown = event => {
  if (preview.value && !panel.value?.contains(event.target) && !findTerm(event.target)) hide()
}
const onPreviewRequest = event => {
  const detail = event.detail
  if (detail instanceof Element) show(detail)
  else if (detail?.element instanceof Element) show(detail.element, { moveFocus: Boolean(detail.moveFocus) })
}
const followLink = event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (anchor?.tagName === 'A') {
    event.preventDefault()
    const original = anchor
    hide()
    // Use the article link so the existing return-to-reading-position feature still works.
    original.click()
  } else hide()
}
const onKeyDown = event => {
  if (!preview.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    dismiss()
    return
  }
  if (event.key !== 'Tab' || event.ctrlKey || event.metaKey || event.altKey) return
  if (!panel.value || !anchor) return
  const dialogControls = getFocusableElements(panel.value)
  const active = document.activeElement
  if (active === anchor) {
    if (!event.shiftKey && dialogControls.length > 0) {
      event.preventDefault()
      cancelClose()
      dialogControls[0].focus({ preventScroll: true })
    }
    return
  }
  if (active === panel.value) {
    if (event.shiftKey) {
      event.preventDefault()
      cancelClose()
      suppressFocus = true
      anchor.focus({ preventScroll: true })
      suppressFocus = false
    } else if (dialogControls.length > 0) {
      event.preventDefault()
      cancelClose()
      dialogControls[0].focus({ preventScroll: true })
    }
    return
  }
  if (!panel.value.contains(active)) return
  if (event.shiftKey) {
    if (active === dialogControls[0]) {
      event.preventDefault()
      cancelClose()
      suppressFocus = true
      anchor.focus({ preventScroll: true })
      suppressFocus = false
    }
    return
  }
  if (active === dialogControls[dialogControls.length - 1]) {
    const nextTarget = findNextTabbableAfter(anchor, panel.value)
    hide()
    if (nextTarget) {
      event.preventDefault()
      nextTarget.focus()
    }
  }
}
const onScroll = event => {
  if (panel.value?.contains(event.target)) return
  // Keyboard focus can scroll a link into view after opening its preview.
  if (anchor === document.activeElement || panel.value?.contains(document.activeElement)) {
    const bounds = anchor?.getBoundingClientRect()
    if (bounds && bounds.bottom > 0 && bounds.top < window.innerHeight) {
      updatePosition()
      return
    }
  }
  hide()
}

watch(() => route.path, hide)
onMounted(() => {
  document.addEventListener('pointerover', onPointerOver)
  document.addEventListener('pointerout', onPointerOut)
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('focusin', onFocusIn)
  document.addEventListener('focusout', onFocusOut)
  window.addEventListener(TERM_PREVIEW_EVENT, onPreviewRequest)
  document.addEventListener('keydown', onKeyDown)
  window.addEventListener('scroll', onScroll, true)
  window.addEventListener('resize', hide)
})
onUnmounted(() => {
  hide()
  document.removeEventListener('pointerover', onPointerOver)
  document.removeEventListener('pointerout', onPointerOut)
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('focusin', onFocusIn)
  document.removeEventListener('focusout', onFocusOut)
  window.removeEventListener(TERM_PREVIEW_EVENT, onPreviewRequest)
  document.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('scroll', onScroll, true)
  window.removeEventListener('resize', hide)
})
</script>

<style>
.term-preview {
  position: fixed;
  z-index: 100;
  width: min(320px, calc(100vw - 24px));
  overflow: visible;
  border: 1px solid var(--ink-line, var(--vp-c-divider));
  border-radius: 4px;
  background: var(--ink-paper, var(--vp-c-bg));
  color: var(--ink-text, var(--vp-c-text-1));
  box-shadow: 0 8px 28px var(--ink-shadow);
  font: 14px / 1.65 var(--ink-font, var(--vp-font-family-base));
}
.term-preview:focus { outline: none; }
.term-preview:focus-visible { outline: 2px solid var(--ink-link, var(--vp-c-brand-1)); outline-offset: 2px; }
.term-preview::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 12px;
  background: transparent;
}
.term-preview[data-placement="bottom"]::before { top: -12px; }
.term-preview[data-placement="top"]::before { bottom: -12px; }
.term-preview-content {
  max-height: min(360px, calc(100dvh - 24px));
  overflow-y: auto;
  padding: 16px 18px;
}
.term-preview-heading { display: flex; align-items: start; justify-content: space-between; gap: 16px; }
.term-preview-heading strong { font-size: 16px; font-weight: 700; }
.term-preview-heading button { color: var(--ink-muted, var(--vp-c-text-2)); padding: 0 5px; font-size: 20px; line-height: 1.2; cursor: pointer; }
.term-preview p { margin: 8px 0 12px; }
.term-preview a { color: var(--ink-link, var(--vp-c-brand-1)); text-decoration: underline; text-underline-offset: 3px; }
.term-preview :is(a, button):focus-visible { outline: 2px solid var(--ink-link, var(--vp-c-brand-1)); outline-offset: 3px; }
</style>
