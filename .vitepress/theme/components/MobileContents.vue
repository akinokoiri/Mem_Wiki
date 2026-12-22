<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { useData } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
import { focusProgrammatically } from '../focus-utils.js'

const props = defineProps({ items: { type: Array, required: true } })
const { theme, frontmatter } = useData()
const { t } = useWikiLocale()
const host = shallowRef(null)
const chapters = shallowRef([])
const current = shallowRef(null)
const trigger = ref(null)
const panel = ref(null)
const open = ref(false)
const expanded = ref(null)
const progress = ref(0)
let media
let frame = 0

// Keep the article's shortcuts (including non-heading targets) in reading order.
// Other outline headings belong under their chapter.
function collectChapters() {
  const shortcuts = new Map()
  for (const item of props.items) {
    const target = document.getElementById(item.id)
    if (target) shortcuts.set(target.closest('h2, h3, h4, summary') || target, item)
  }
  const depth = frontmatter.value.outline?.[1] ?? 3
  const result = []
  const targets = document.querySelectorAll('.vp-doc :is(h2, h3, h4)[id]:not(.ignore-header), .vp-doc summary')
  for (const el of targets) {
    const item = shortcuts.get(el)
    if (!item && (el.tagName === 'SUMMARY' || Number(el.tagName[1]) > depth)) continue
    const label = el.tagName === 'SUMMARY'
      ? t(item.label)
      : el.textContent.replace(/\u200b/g, '').replace(/#\s*$/, '').trim()
    const entry = { el, id: el.id || item.id, label }
    const parent = result.at(-1)
    // A promoted H3 must not swallow the next H3 as its child.
    if (!parent || item || el.tagName === 'H2' || el.tagName === parent.el.tagName) {
      result.push({ ...entry, short: item ? t(item.label) : label, children: [] })
    } else {
      parent.children.push(entry)
    }
  }
  return result
}

function measure() {
  frame = 0
  const limit = host.value.getBoundingClientRect().bottom + 20
  const max = document.documentElement.scrollHeight - window.innerHeight
  const atEnd = max > 0 && window.scrollY >= max - 2
  current.value = chapters.value.findLast(({ el }) => el.offsetParent && (atEnd || el.getBoundingClientRect().top <= limit))
  progress.value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(measure)
}

function close() {
  open.value = false
  expanded.value = null
}

function follow(entry) {
  close()
  focusProgrammatically(entry?.el, { preventScroll: true })
}

function returnToTop() {
  close()
  if (typeof window !== 'undefined') {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }
  if (typeof document !== 'undefined') {
    const topTarget = document.querySelector('.vp-doc h1, main h1')
      || document.getElementById('VPContent')
      || document.querySelector('main')
      || trigger.value
    focusProgrammatically(topTarget, { preventScroll: true })
  }
}

function dismiss(event) {
  if (open.value && !trigger.value?.contains(event.target) && !panel.value?.contains(event.target)) close()
}

async function toggleChildren(id, row) {
  expanded.value = expanded.value === id ? null : id
  await nextTick()
  if (!expanded.value || !panel.value) return
  // Keep the selected row in view even if a longer group above it closed.
  const bottom = row.offsetTop + row.parentElement.offsetHeight
  const top = Math.max(panel.value.scrollTop, bottom - panel.value.clientHeight)
  panel.value.scrollTop = Math.min(top, row.offsetTop)
}

async function toggle() {
  if (open.value) return close()
  open.value = true
  await nextTick()
  const active = panel.value?.querySelector('[aria-current]')
  if (active) panel.value.scrollTop = active.offsetTop - (panel.value.clientHeight - active.offsetHeight) / 2
}

function syncWidth() {
  close()
  if (media.matches) {
    host.value = document.querySelector('.VPLocalNav > .container')
    if (!host.value) return
    chapters.value = collectChapters()
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
  } else {
    detach()
  }
}

function detach() {
  host.value = null
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  document.removeEventListener('pointerdown', dismiss)
  document.removeEventListener('focusin', dismiss)
  cancelAnimationFrame(frame)
  frame = 0
}

onMounted(() => {
  media = matchMedia('(max-width: 1279px)')
  media.addEventListener('change', syncWidth)
  syncWidth()
})
onBeforeUnmount(() => {
  media.removeEventListener('change', syncWidth)
  detach()
})
</script>

<template>
  <Teleport v-if="host && chapters.length" :to="host">
    <nav class="mobile-contents" :aria-label="t('本页导航')" @keydown.esc="close(); trigger.focus()">
      <button ref="trigger" class="contents-toggle" type="button" :aria-expanded="open"
        :aria-label="current ? `${t('本页导航')} · ${current.short}` : undefined"
        :aria-controls="open ? 'wiki-chapters' : undefined" @click="toggle">
        <span class="contents-label">{{ current?.short || t('本页导航') }}</span>
        <span class="vpi-chevron-right" aria-hidden="true" />
      </button>
      <div v-if="open" id="wiki-chapters" ref="panel" class="contents-panel">
        <div v-for="chapter in chapters" :key="chapter.id" class="contents-chapter">
          <div class="contents-row">
            <a :href="`#${chapter.id}`" :aria-current="chapter === current ? 'location' : undefined" @click="follow(chapter)">
              {{ chapter.label }}
            </a>
            <button v-if="chapter.children.length" type="button" :aria-label="chapter.label"
              :aria-expanded="expanded === chapter.id" @click="toggleChildren(chapter.id, $event.currentTarget.parentElement)">
              <span class="vpi-chevron-right" aria-hidden="true" />
            </button>
          </div>
          <div v-if="expanded === chapter.id" class="contents-children">
            <a v-for="sub in chapter.children" :key="sub.id" :href="`#${sub.id}`" @click="follow(sub)">{{ sub.label }}</a>
          </div>
        </div>
        <a href="#" class="contents-top" @click.prevent="returnToTop">{{ theme.returnToTopLabel }}</a>
      </div>
      <span class="contents-progress" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }" />
    </nav>
  </Teleport>
</template>

<style>
/* Keep the theme's sticky row and sidebar trigger. The native outline remains
   available until the article's chapter menu is mounted. */
.ink-archive .VPLocalNav > .container:has(.mobile-contents) {
  position: relative;
  align-items: stretch;
  --gutter: 20px;
}
.ink-archive .VPLocalNavOutlineDropdown:has(~ .mobile-contents) { display: none; }
.ink-archive .VPLocalNav .menu:has(~ .mobile-contents) {
  padding: 0 14px 0 var(--gutter);
  flex-shrink: 0;
  font-size: 13px;
  min-height: 47px;
}
.mobile-contents { min-width: 0; flex: 1; }
.mobile-contents .contents-toggle {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  min-height: 47px;
  padding: 0 var(--gutter) 0 8px;
  gap: 8px;
  color: var(--ink-text);
  font-size: 14px;
  font-weight: 600;
}
.contents-label { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mobile-contents .vpi-chevron-right { flex: none; font-size: 16px; color: var(--ink-secondary); transform: rotate(90deg); }
.mobile-contents [aria-expanded="true"] .vpi-chevron-right { transform: rotate(-90deg); }
.contents-progress { position: absolute; inset: auto 0 -1px; height: 2px; background: var(--ink-link); transform-origin: left; }
.contents-panel {
  position: absolute;
  inset: 100% 0 auto;
  background: var(--ink-paper);
  border-block: 1px solid var(--ink-line);
  max-height: min(70dvh, 100dvh - 112px, 540px);
  overflow-y: auto;
  overscroll-behavior-y: contain;
  box-shadow: 0 10px 16px -6px var(--ink-shadow);
}
.contents-row { display: flex; align-items: stretch; }
.contents-panel a, .contents-row button { display: flex; align-items: center; min-height: 46px; }
.contents-panel a { flex: 1; padding: 10px var(--gutter); overflow-wrap: anywhere; color: var(--ink-text); font-size: 14px; font-weight: 500; line-height: 1.55; }
.contents-row button { justify-content: center; flex: 0 0 54px; }
.contents-chapter + .contents-chapter, .contents-top { border-top: 1px solid var(--ink-line); }
.contents-row:has([aria-current]) { background: var(--ink-focus-bg); box-shadow: inset 3px 0 var(--ink-link); }
.contents-panel a[aria-current] { color: var(--ink-link); font-weight: 700; }
.contents-children a { padding-left: calc(var(--gutter) + 16px); color: var(--ink-secondary); font-weight: 400; }
.contents-panel .contents-top { color: var(--ink-link); }
.ink-archive .VPLocalNav :focus-visible { outline-offset: -3px; }
@media (min-width: 640px) {
  .ink-archive .VPLocalNav > .container:has(.mobile-contents) { --gutter: 32px; }
}
@media (min-width: 960px) {
  .mobile-contents .contents-toggle { padding-left: var(--gutter); justify-content: flex-start; }
  .contents-panel { max-width: 520px; border-right: 1px solid var(--ink-line); }
}
</style>
