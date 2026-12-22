<template>
  <component
    :is="badge.tag"
    :type="badge.type"
    :href="badge.href ? withBase(badge.href) : undefined"
    :class="badge.classes"
    :style="badge.themeStyle"
    :title="badge.title"
    :data-term-preview="badge.dataTermPreview"
    :aria-expanded="badge.ariaExpanded"
    :tabindex="badge.tabindex"
  >
    <img v-if="badge.showIcon" :src="withBase(badge.iconSrc)" class="noun-icon" alt="" @error="handleImageError" />
    <template v-if="badge.label !== slotText">{{ badge.label }}</template>
    <slot v-else></slot>
  </component>
</template>

<script setup>
import { computed, useSlots, ref } from 'vue'
import { withBase } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
import { resolveDstBadge } from '../../data/dst-badge.js'

const { isEnglish } = useWikiLocale()

const props = defineProps({
  term: String,
  icon: String, // health, sanity, hunger, soul, beast, ghost, collar, etc.
  hideIcon: Boolean,
  // A later mention in the same section: no icon, quiet link (see archive.css).
  repeat: Boolean,
})

const slots = useSlots()
const imageError = ref(false)

const extractText = (vnodes) => {
  if (!vnodes) return ''
  let text = ''
  for (const vnode of vnodes) {
    if (typeof vnode === 'string') {
      text += vnode
    } else if (typeof vnode.children === 'string') {
      text += vnode.children
    } else if (Array.isArray(vnode.children)) {
      text += extractText(vnode.children)
    } else if (typeof vnode.children === 'object' && vnode.children?.default) {
      text += extractText(vnode.children.default())
    }
  }
  return text
}

const slotText = computed(() => {
  if (slots.default) {
    return extractText(slots.default())
  }
  return ''
})

const badge = computed(() => resolveDstBadge({
  term: props.term,
  icon: props.icon,
  text: slotText.value,
  english: isEnglish.value,
  repeat: props.repeat,
  hideIcon: props.hideIcon,
  imageError: imageError.value,
}))

const handleImageError = () => {
  imageError.value = true
}
</script>
