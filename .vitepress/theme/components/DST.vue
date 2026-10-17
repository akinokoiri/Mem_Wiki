<template>
  <component 
    :is="targetLink ? 'a' : 'span'"
    :href="targetLink ? withBase(localizeLink(targetLink)) : undefined"
    class="dst-noun" 
    :class="{ 'has-link': targetLink, 'is-repeat': repeat }"
    :style="themeStyle" 
    :title="preview ? undefined : hoverTitle"
    :data-term-preview="preview?.term"
    :tabindex="preview && !targetLink ? 0 : undefined"
  >
    <img v-if="!hideIcon && !repeat" :src="withBase(iconSrc)" class="noun-icon" alt="" @error="handleImageError" />
    <template v-if="translatedLabel !== slotText">{{ translatedLabel }}</template>
    <slot v-else></slot>
  </component>
</template>

<script setup>
import { computed, useSlots, ref } from 'vue'
import { withBase } from 'vitepress'
import { iconMap, colorMap, linkMap, officialTerms, nounMap, iconToNounMap } from './icons.js'
import { getTermPreview } from '../../data/term-previews.js'
import { useWikiLocale } from '../../data/locale.js'
import { termTranslations } from '../../data/terms-en.js'
const { isEnglish, t, localizeLink } = useWikiLocale()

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

const nounText = computed(() => props.term || slotText.value)
const translatedLabel = computed(() => isEnglish.value ? (termTranslations[props.term || slotText.value] || slotText.value) : t(slotText.value))
const preview = computed(() => getTermPreview(nounText.value, props.icon))

const isModifier = computed(() => {
  const text = nounText.value.trim()
  return /^[+−-]?\d+/.test(text)
})

const targetLink = computed(() => {
  const directLink = linkMap[nounText.value]
  if (directLink) return directLink

  if (isModifier.value && props.icon) {
    const iconKey = props.icon.toLowerCase().trim()
    // 官方词条无需跳转
    if (officialTerms.includes(iconKey)) {
      return null
    }
    const canonicalNoun = iconToNounMap[iconKey]
    if (canonicalNoun && linkMap[canonicalNoun]) {
      return linkMap[canonicalNoun]
    }
  }
  return null
})

const hoverTitle = computed(() => {
  const iconKey = props.icon ? props.icon.toLowerCase().trim() : 'mod'
  // Fallback to nounMap if icon prop is not provided
  const resolvedIcon = iconKey !== 'mod' ? iconKey : (nounMap[nounText.value] || 'mod')
  
  if (officialTerms.includes(resolvedIcon)) {
    return t('官方属性/词条', 'Base-game stat / term')
  }
  
  if (isModifier.value && props.icon) {
    const iconKeyLower = props.icon.toLowerCase().trim()
    if (officialTerms.includes(iconKeyLower)) {
      return t('官方属性/词条', 'Base-game stat / term')
    }
    const canonicalNoun = iconToNounMap[iconKeyLower]
    if (canonicalNoun) {
      return isEnglish.value ? `Mod term: ${termTranslations[canonicalNoun] || canonicalNoun}` : `模组词条: ${canonicalNoun}`
    }
  }
  
  return isEnglish.value ? `Mod term: ${termTranslations[nounText.value] || nounText.value}` : `模组词条: ${nounText.value}`
})

const iconSrc = computed(() => {
  if (imageError.value) {
    return '/icons/icon_mod.webp'
  }
  const iconKey = props.icon ? props.icon.toLowerCase().trim() : 'mod'
  return iconMap[iconKey] || '/icons/icon_mod.webp'
})

const themeStyle = computed(() => {
  const iconKey = props.icon ? props.icon.toLowerCase().trim() : 'mod'
  const colors = colorMap[iconKey] || colorMap['mod']
  return {
    '--dst-theme-h': colors.h,
    '--dst-theme-s': colors.s + '%',
    '--dst-theme-l': colors.l + '%'
  }
})

const handleImageError = () => {
  imageError.value = true
}
</script>

<style scoped>
.dst-noun {
  --dst-theme-h: 199;
  --dst-theme-s: 92%;
  --dst-theme-l: 60%;
  
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  font-size: 0.9em;
  padding: 1px 6px;
  margin: 0 2px;
  border-radius: 4px;
  
  /* Glassmorphism & HSL Gradient variables */
  background: linear-gradient(135deg, hsla(var(--dst-theme-h), var(--dst-theme-s), var(--dst-theme-l), 0.08), hsla(var(--dst-theme-h), var(--dst-theme-s), var(--dst-theme-l), 0.18));
  border: 1px solid hsla(var(--dst-theme-h), var(--dst-theme-s), var(--dst-theme-l), 0.3);
  color: hsl(var(--dst-theme-h), var(--dst-theme-s), var(--dst-theme-l)) !important;
  
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  vertical-align: middle;
  cursor: help;
  position: relative;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
}

.dst-noun.has-link {
  cursor: pointer;
  text-decoration: none;
}

.dst-noun:hover {
  background: linear-gradient(135deg, hsla(var(--dst-theme-h), var(--dst-theme-s), var(--dst-theme-l), 0.1), hsla(var(--dst-theme-h), var(--dst-theme-s), var(--dst-theme-l), 0.25));
  border-color: hsla(var(--dst-theme-h), var(--dst-theme-s), var(--dst-theme-l), 0.5);
  transform: translateY(-1.5px);
  box-shadow: 0 4px 12px hsla(var(--dst-theme-h), var(--dst-theme-s), var(--dst-theme-l), 0.35);
}

.noun-icon {
  width: 15px;
  height: 15px;
  object-fit: contain;
  vertical-align: middle;
  transition: transform 0.25s ease;
}

.dst-noun:hover .noun-icon {
  transform: translateY(-1px) scale(1.1);
}
</style>
