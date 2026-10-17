<script setup>
// A boss page's phase navigation. Segments are sized by the share of health each
// phase covers (`span`), link to the phase's section and light up as the reader
// scrolls through it. On wide screens the rail stays under the top bar while the
// fight is being read; VitePress's default 134px scroll offset clears it.
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  phases: { type: Array, required: true }, // [{ id, label, note, span, tone: 'p1' | 'p2' | 'end' }]
  links: { type: Array, default: () => [] }, // [{ id, label }]
})

const current = ref(null)
const stuck = ref(false)
const sentinel = ref(null)
let frame = 0
let observer
let targets = []

const measure = () => {
  frame = 0
  const line = 150
  let active = null
  for (const target of targets) {
    if (target.el.getBoundingClientRect().top <= line) active = target.id
    else break
  }
  current.value = active
}
const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure) }

onMounted(() => {
  targets = [...props.phases, ...props.links]
    .map(item => ({ id: item.id, el: document.getElementById(item.id) }))
    .filter(target => target.el)
    .sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  if (typeof IntersectionObserver !== 'undefined' && sentinel.value) {
    observer = new IntersectionObserver(([entry]) => {
      stuck.value = !entry.isIntersecting && entry.boundingClientRect.top < 0
    }, { rootMargin: '-57px 0px 0px 0px' })
    observer.observe(sentinel.value)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
  observer?.disconnect()
})
</script>

<template>
  <div ref="sentinel" class="phase-rail-sentinel" aria-hidden="true"></div>
  <nav class="phase-rail" :class="{ 'is-stuck': stuck }" :aria-label="label">
    <ol class="phase-rail-phases">
      <li v-for="phase in phases" :key="phase.id" :data-tone="phase.tone" :class="{ 'is-current': current === phase.id }" :style="{ flexGrow: phase.span }">
        <a :href="`#${phase.id}`" :aria-current="current === phase.id ? 'location' : undefined">
          <span class="phase-rail-bar" aria-hidden="true"></span>
          <span class="phase-rail-label">{{ phase.label }}</span>
          <span class="phase-rail-note">{{ phase.note }}</span>
        </a>
      </li>
    </ol>
    <ul v-if="links.length" class="phase-rail-links">
      <li v-for="link in links" :key="link.id"><a :href="`#${link.id}`" :class="{ 'is-current': current === link.id }" :aria-current="current === link.id ? 'location' : undefined">{{ link.label }}</a></li>
    </ul>
  </nav>
</template>
