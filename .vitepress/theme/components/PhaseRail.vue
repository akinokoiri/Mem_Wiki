<script setup>
// The phase overview stays in the article on narrow screens.
import MobileContents from './MobileContents.vue'
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  phases: { type: Array, required: true }, // [{ id, label, note, span, tone: 'p1' | 'p2' | 'end' }]
  links: { type: Array, default: () => [] }, // [{ id, label }]
})

const current = ref(null)
const stuck = ref(false)
const railRef = ref(null)
let frame = 0
let targets = []

const measure = () => {
  frame = 0
  if (window.innerWidth < 1280) {
    stuck.value = false
    current.value = null
    return
  }
  if (railRef.value) {
    const style = window.getComputedStyle(railRef.value)
    const stickyTop = parseFloat(style.top) || 0
    stuck.value = style.position === 'sticky' && window.scrollY > 24 && railRef.value.getBoundingClientRect().top <= stickyTop + 2
  }
  const railBottom = stuck.value ? railRef.value?.getBoundingClientRect().bottom ?? 0 : 0
  const line = Math.max(150, railBottom + 12)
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
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <MobileContents :items="[...phases, ...links]" />
  <nav ref="railRef" class="phase-rail" :class="{ 'is-stuck': stuck }" :aria-label="label">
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
