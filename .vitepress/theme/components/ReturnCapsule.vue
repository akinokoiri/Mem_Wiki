<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
import { focusProgrammatically } from '../focus-utils.js'

const router = useRouter()
const { t, isEnglish } = useWikiLocale()

const isVisible = ref(false)
const returnTitle = ref('')
const returnUrl = ref('')
const returnLabel = computed(() => {
  const title = t(returnTitle.value)
  // An older Chinese session can retain a heading without an English lookup.
  // Keep its return destination, while using a localized generic button label.
  return isEnglish.value && /[\u3400-\u9fff]/.test(title)
    ? t('返回上文') : `${t('返回上文：')}${title}`
})

const checkStorage = () => {
  if (typeof window !== 'undefined') {
    const title = sessionStorage.getItem('mem_wiki_return_text')
    const url = sessionStorage.getItem('mem_wiki_return_url')
    
    if (title && url) {
      returnTitle.value = title
      returnUrl.value = url
      isVisible.value = true
    } else {
      isVisible.value = false
    }
  }
}

const goBack = () => {
  if (returnUrl.value) {
    router.go(returnUrl.value)
    dismiss({ restoreFocus: false })
  }
}

const dismiss = ({ restoreFocus = true } = {}) => {
  sessionStorage.removeItem('mem_wiki_return_text')
  sessionStorage.removeItem('mem_wiki_return_url')
  isVisible.value = false
  if (restoreFocus && typeof document !== 'undefined') {
    const target = document.querySelector('.vp-doc h1, main h1')
      || document.getElementById('VPContent')
      || document.querySelector('main')
    focusProgrammatically(target, { preventScroll: true })
  }
}

onMounted(() => {
  checkStorage()
  window.addEventListener('mem-wiki-route-changed', checkStorage)
})

onUnmounted(() => {
  window.removeEventListener('mem-wiki-route-changed', checkStorage)
})
</script>

<template>
  <Transition name="capsule">
    <div v-if="isVisible" class="return-capsule" :title="t('返回上一阅读位置')">
      <button type="button" class="return-capsule-main" :aria-label="`↶ ${returnLabel}`" :title="returnLabel" @click="goBack">
        <span class="return-capsule-icon">↶</span>
        <span class="return-capsule-text">{{ returnLabel }}</span>
        <span class="return-capsule-short">{{ t('返回上文') }}</span>
      </button>
      <div class="return-capsule-divider" aria-hidden="true"></div>
      <button type="button" class="return-capsule-close" @click.stop="dismiss()" :aria-label="t('关闭返回上文')" :title="t('关闭并留在当前页面')">×</button>
    </div>
  </Transition>
</template>
