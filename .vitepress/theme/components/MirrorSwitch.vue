<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import { isEnglishPath } from '../../data/locale-routing.js'
import { mirrorTargetFor, mirrorUi } from '../../data/mirror-routing.js'

const route = useRoute()
const current = ref(route.path)
const hostname = ref('')

const sync = () => {
  if (typeof location === 'undefined') return
  hostname.value = location.hostname
  current.value = location.pathname + location.search + location.hash
}

watch(() => route.path, () => {
  current.value = route.path
  sync()
})

onMounted(() => {
  sync()
  window.addEventListener('hashchange', sync)
  window.addEventListener('popstate', sync)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', sync)
  window.removeEventListener('popstate', sync)
})

const english = computed(() => isEnglishPath(route.path))
const ui = computed(() => mirrorUi(hostname.value, english.value))
const href = computed(() => mirrorTargetFor(current.value, hostname.value))

// Refresh destination at activation so replaceState skill hashes stay intact.
function prepare(event) {
  sync()
  event.currentTarget.href = mirrorTargetFor(current.value, hostname.value)
}
</script>

<template>
  <a
    class="wiki-mirror-switch"
    :href="href"
    :title="ui.ariaLabel"
    :aria-label="ui.ariaLabel"
    @pointerenter="sync"
    @focus="sync"
    @pointerdown="prepare"
    @keydown.enter="prepare"
    @click.capture="prepare"
  >
    {{ ui.label }}
  </a>
</template>

<style>
.wiki-mirror-switch {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 0 10px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  margin-left: 8px;
  white-space: nowrap;
}
.wiki-mirror-switch:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}
.wiki-mirror-switch:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
.wiki-nav-screen-links {
  margin-top: 16px;
}
.wiki-nav-screen-links .wiki-mirror-switch {
  width: 100%;
  min-height: 44px;
  margin-left: 0;
}
@media (width < 1100px) {
  .VPNavBar .wiki-mirror-switch {
    display: none;
  }
}
/* Keep VitePress's navigation screen at widths too narrow for the bilingual header. */
@media (768px <= width < 1100px) {
  .VPNav .VPNavBarMenu,
  .VPNav .VPNavBarExtra {
    display: none;
  }
  .VPNav .VPNavBarHamburger {
    display: flex;
  }
  .VPNav .VPNavScreen {
    display: block;
  }
}
</style>
