<script setup>
// Homepage stage: the workshop banner rebuilt in layers so the act curtain can
// part once per browser session. Layer order: stage art, house-light dimmer,
// act curtains, stone proscenium (hides curtain edges), title lettering.
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  lang: { type: String, default: 'zh' },
})

const SEEN_KEY = 'mem-curtain'
const seen = ref(false)
const ready = ref(false)
const scene = ref(null)
const zh = props.lang !== 'en'

const copy = zh
  ? {
      title: '芒伊木-重制：福音与假面',
      tagline: '《饥荒：联机版》人物「芒伊木」模组 Wiki',
      search: '搜索机制、物品、技能、随从或配置项',
      searchLabel: '搜索 Wiki',
      routes: [
        { href: '/mechanics/quick-start', name: '极速上手', note: '第一次玩芒伊木', primary: true },
        { href: '/mechanics/whats-new', name: '大更新导览', note: '更新前玩过，看改了什么' },
      ],
    }
  : {
      title: 'Mangem Reborn: Gospel & Masque',
      tagline: "Mod wiki for the Don't Starve Together character Mangem",
      search: 'Search mechanics, items, skills, followers or settings',
      searchLabel: 'Search the Wiki',
      routes: [
        { href: '/en/mechanics/quick-start', name: 'Quick Start', note: 'New to Mangem', primary: true },
        { href: '/en/mechanics/whats-new', name: "What's New", note: 'Played before this update' },
      ],
    }

let searchObserver
const openSearch = () => {
  const button = searchBtn.value
  const navSearch = document.querySelector('#local-search button')
  if (!button || !navSearch || searchObserver) return
  const sourceUrl = location.href
  let modal
  button.focus({ preventScroll: true })
  // Local search teleports to the body, including when its code loads on demand.
  searchObserver = new MutationObserver(() => {
    if (!modal) {
      modal = document.querySelector('.VPLocalSearchBox')
    } else if (!modal.isConnected) {
      searchObserver.disconnect()
      searchObserver = undefined
      if (location.href === sourceUrl && document.activeElement === document.body) {
        button.focus({ preventScroll: true })
      }
    }
  })
  searchObserver.observe(document.body, { childList: true })
  navSearch.click()
}

// While the stage sits under the nav, the nav wears the stage colour; once the
// stage scrolls away it fades back to paper. Hide the duplicate nav search
// button while the hero search bar itself is still visible on screen.
const stage = ref(null)
const searchBtn = ref(null)
let frame = 0
const syncNav = () => {
  frame = 0
  const el = stage.value
  if (!el) return
  const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--vp-nav-height')) || 56
  const html = document.documentElement
  html.classList.toggle('mem-stage-top', el.getBoundingClientRect().bottom > nav + 1)
  const sb = searchBtn.value
  html.classList.toggle('mem-stage-search-on', Boolean(sb && sb.getBoundingClientRect().bottom > nav + 1))
}
const onScroll = () => { if (!frame) frame = requestAnimationFrame(syncNav) }

onBeforeUnmount(() => {
  searchObserver?.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
  document.documentElement.classList.remove('mem-stage-top', 'mem-stage-search-on')
})

onMounted(() => {
  syncNav()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  try {
    // SPA visits after the first one skip the curtain before the next paint;
    // hard reloads are covered by the inline head script (html.mem-curtain-seen).
    seen.value = sessionStorage.getItem(SEEN_KEY) === '1'
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch { /* storage blocked: curtain simply plays */ }
  // Part the curtain only once the scene behind it has arrived.
  const img = scene.value
  const go = () => { ready.value = true }
  if (!img || img.complete) go()
  else {
    img.addEventListener('load', go, { once: true })
    img.addEventListener('error', go, { once: true })
    setTimeout(go, 1500)
  }
})
</script>

<template>
  <section ref="stage" class="mem-stage" :class="{ 'is-seen': seen, 'is-ready': ready }" :aria-label="copy.title">
    <div class="mem-stage-art">
      <img
        ref="scene"
        class="mem-stage-layer mem-stage-scene"
        src="/home/stage-1949.webp"
        srcset="/home/stage-1000.webp 1000w, /home/stage-1949.webp 1949w"
        sizes="(max-width: 720px) 100vw, 1120px"
        width="1949" height="913" alt="" fetchpriority="high" decoding="async"
      />
      <div class="mem-stage-dimmer" aria-hidden="true"></div>
      <div class="mem-stage-curtains" aria-hidden="true">
        <div class="mem-curtain is-left"></div>
        <div class="mem-curtain is-right"></div>
      </div>
      <img
        class="mem-stage-layer mem-stage-stone"
        src="/home/stone-1600.webp"
        srcset="/home/stone-800.webp 800w, /home/stone-1600.webp 1600w"
        sizes="(max-width: 640px) calc(100vw - 16px), min(1120px, calc(100vw - 32px))"
        alt="" aria-hidden="true" width="1600" height="750"
      />
      <h1 class="mem-stage-title">
        <img :src="zh ? '/home/title-zh.svg' : '/home/title-en.svg'" :alt="copy.title" width="1260" height="590" />
      </h1>
    </div>

    <div class="mem-stage-bill">
      <p class="mem-stage-tagline">{{ copy.tagline }}</p>
      <button ref="searchBtn" type="button" class="mem-stage-search" :aria-label="copy.searchLabel" @click="openSearch">
        <svg class="mem-cut" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0.4 5 L99.7 1 L99.4 96 L0.2 99.4 Z" vector-effect="non-scaling-stroke" /></svg>
        <svg class="mem-stage-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.6-3.6" /></svg>
        <span>{{ copy.search }}</span>
        <kbd>Ctrl K</kbd>
      </button>
      <nav class="mem-stage-routes" :aria-label="zh ? '从这里开始' : 'Start here'">
        <a v-for="r in copy.routes" :key="r.href" :href="r.href" :class="{ 'is-primary': r.primary }">
          <svg class="mem-cut" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path :d="r.primary ? 'M1 9 L99.3 1.5 L99.7 93 L0.5 99 Z' : 'M0.6 2 L99.4 8 L98.9 99 L1.3 94 Z'" vector-effect="non-scaling-stroke" />
          </svg>
          <strong>{{ r.name }}</strong>
          <span>{{ r.note }}</span>
        </a>
      </nav>
    </div>
  </section>
</template>

<style>
.mem-stage {
  --stage-ink: #150f0c;
  --stage-ivory: #f1e7d2;
  --stage-muted: #c4b294;
  --stage-brass: #e2b467;
  --stage-curtain: #6f1515;
  /* stone opening inside the 1949x913 canvas, from build_home_stage.py */
  --open-l: 11.544%;
  --open-t: 17.634%;
  --open-r: 11.647%;
  --open-b: 17.525%;
  position: relative;
  box-sizing: border-box;
  padding: clamp(12px, 2.4vh, 28px) 16px clamp(40px, 5vh, 56px);
  overflow: hidden;
  /* the warm glow stays off the top edge so the nav colour meets it cleanly */
  background:
    radial-gradient(60% 48% at 50% 54%, rgba(196, 122, 52, .2), transparent 70%),
    radial-gradient(90% 40% at 50% 100%, rgba(120, 30, 24, .28), transparent 75%),
    var(--stage-ink);
  color: var(--stage-ivory);
}

/* Desktop: the stage fills the first screen, letting the torn paper edge
   peek along the bottom as a quiet cue that more content sits below. */
@media (min-width: 720px) {
  .mem-stage {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: calc(100svh - var(--vp-nav-height, 56px));
  }
}

/* Torn paper edge: the archive page is laid over the stage, not butted
   against it. Coloured with the page background, so it follows dark mode. */
.mem-stage::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 18px;
  background: var(--ink-paper);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 18' preserveAspectRatio='none'%3E%3Cpath d='M0 18V10l9-3 8 4 11-5 9 3 7-4 12 5 8-2 10 4 9-6 11 3 8 3 10-5 12 4 7-2 9 5 11-4 10 1 8-5 12 6 9-3 8 2 11-4 10 5 7-3 12 2 9-5 10 4 8 3 11-6 9 4 10-2 8 4 12-5 9 3 7 3 14-2 15-2V18Z'/%3E%3C/svg%3E") repeat-x 0 0 / 360px 18px;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 18' preserveAspectRatio='none'%3E%3Cpath d='M0 18V10l9-3 8 4 11-5 9 3 7-4 12 5 8-2 10 4 9-6 11 3 8 3 10-5 12 4 7-2 9 5 11-4 10 1 8-5 12 6 9-3 8 2 11-4 10 5 7-3 12 2 9-5 10 4 8 3 11-6 9 4 10-2 8 4 12-5 9 3 7 3 14-2 15-2V18Z'/%3E%3C/svg%3E") repeat-x 0 0 / 360px 18px;
  pointer-events: none;
}

/* Nav wears the stage colour while the stage is under it (see syncNav). */
.VPNavBar { transition: background-color .35s ease; }
/* Hide the duplicate nav search button while the hero search bar is on screen,
   keeping its flex container intact so nav links never shift horizontally. */
.VPNavBarSearch #local-search { transition: opacity .22s ease, visibility .22s ease; }
html.mem-stage-search-on .VPNavBarSearch #local-search {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
html.mem-stage-top .VPNavBar .divider,
html.mem-stage-top .VPNavBar .divider-line { background: transparent !important; }
html.mem-stage-top .VPNav {
  --mem-nav-bg: #150f0c;
  --mem-border: transparent;
  --ink-text: #f1e7d2;
  --ink-secondary: #c4b294;
  --ink-muted: #a89679;
  --ink-line: rgba(241, 231, 210, .14);
  --ink-soft: #221a15;
  --ink-surface: #1d1612;
  --ink-link: #e2b467;
  --vp-c-text-1: #f1e7d2;
  --vp-c-text-2: #c4b294;
  --vp-c-text-3: #a89679;
  --vp-c-bg: #150f0c;
  --vp-nav-screen-bg-color: var(--vp-c-bg);
  --vp-c-bg-alt: #221a15;
  --vp-c-bg-soft: #221a15;
  --vp-c-bg-mute: #2a201a;
  --vp-c-bg-elv: #1d1612;
  --vp-c-divider: rgba(241, 231, 210, .14);
  --vp-c-gutter: rgba(241, 231, 210, .14);
  --vp-c-border: rgba(241, 231, 210, .22);
  --vp-c-brand-1: #e2b467;
  --vp-c-brand-2: #e2b467;
  --vp-c-brand-3: #e2b467;
}

.mem-stage-art {
  position: relative;
  width: min(1120px, 100%, max(520px, calc((100svh - var(--vp-nav-height, 64px) - 270px) * 2.1347)));
  margin: 0 auto;
  aspect-ratio: 1949 / 913;
}

.mem-stage-layer,
.mem-stage-title img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  user-select: none;
  -webkit-user-drag: none;
}

.mem-stage-title { margin: 0; }
.mem-stage-title img { z-index: 4; filter: drop-shadow(0 6px 14px rgba(0, 0, 0, .45)); }
.mem-stage-stone { z-index: 3; }

/* House lights: the stage starts dim and comes up as the curtain clears. */
.mem-stage-dimmer {
  position: absolute;
  z-index: 1;
  inset: var(--open-t) var(--open-r) var(--open-b) var(--open-l);
  background: #000;
  opacity: 0;
  animation: mem-house-lights 1.1s ease-out 1.25s both;
  pointer-events: none;
}

.mem-stage-curtains {
  position: absolute;
  z-index: 2;
  inset: calc(var(--open-t) - 3%) calc(var(--open-r) - 1.5%) calc(var(--open-b) - 3%) calc(var(--open-l) - 1.5%);
  overflow: hidden;
  pointer-events: none;
}

.mem-curtain {
  position: absolute;
  top: 0;
  width: 53%;
  height: 100%;
  /* Backgrounds are fetched only when the curtain has a rendered box. */
  background: var(--stage-curtain) center / 100% 100% no-repeat;
  will-change: transform;
}

.mem-curtain.is-left { left: 0; background-image: url('/home/curtain-left.webp'); transform-origin: left center; animation: mem-curtain-part 1.35s cubic-bezier(.62, 0, .18, 1) .35s both paused; }
.mem-curtain.is-right { right: 0; background-image: url('/home/curtain-right.webp'); transform-origin: right center; animation: mem-curtain-part 1.35s cubic-bezier(.62, 0, .18, 1) .35s both paused; }
.mem-stage-dimmer { animation-play-state: paused; }
.mem-stage.is-ready .mem-curtain,
.mem-stage.is-ready .mem-stage-dimmer { animation-play-state: running; }

@keyframes mem-curtain-part {
  0% { transform: scaleX(1); opacity: 1; }
  80% { opacity: 1; }
  100% { transform: scaleX(.06); opacity: 0; }
}

@keyframes mem-house-lights {
  from { opacity: .55; }
  to { opacity: 0; }
}

/* Already seen this session, or the visitor prefers less motion: open stage. */
.mem-curtain-seen .mem-stage-curtains,
.mem-curtain-seen .mem-stage-dimmer,
.mem-stage.is-seen .mem-stage-curtains,
.mem-stage.is-seen .mem-stage-dimmer { display: none; }

@media (prefers-reduced-motion: reduce) {
  .mem-stage-curtains,
  .mem-stage-dimmer { display: none; }
}

.mem-stage-bill {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  gap: 14px;
  box-sizing: border-box;
  width: min(680px, 100%);
  margin: clamp(10px, 2vh, 20px) auto 0;
  text-align: center;
}

.mem-home-page .mem-stage-tagline {
  margin: 0;
  color: var(--stage-muted);
  font-size: 15px;
  line-height: 1.6;
  text-wrap: balance;
}

/* Controls borrow two things from the art, nothing else: its thick ink
   outline and the curtain crimson. One hand-cut shape (.mem-cut, an inline
   SVG quad drawn with a non-scaling stroke) is shared by all three controls:
   filled for the primary route, outlined for the rest. No textures. */
.mem-cut {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.mem-cut path {
  fill: transparent;
  stroke: rgba(241, 231, 210, .34);
  stroke-width: 1.5px;
  stroke-linejoin: round;
  transition: fill .16s, stroke .16s;
}

.mem-stage-search {
  position: relative;
  z-index: 0;
  isolation: isolate;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 52px;
  padding: 0 14px 0 18px;
  box-sizing: border-box;
  border: 0;
  background: none;
  color: var(--stage-muted);
  font: inherit;
  font-size: 15px;
  text-align: left;
  cursor: pointer;
}
.mem-stage-search .mem-cut path { fill: rgba(255, 238, 210, .05); }
.mem-stage-search:hover { color: var(--stage-ivory); }
.mem-stage-search:hover .mem-cut path { fill: rgba(255, 238, 210, .09); stroke: rgba(241, 231, 210, .6); }
.mem-stage-search:focus-visible { outline: 2px solid var(--stage-brass); outline-offset: 4px; }
.mem-stage-search-icon { flex: 0 0 auto; color: var(--stage-muted); }
.mem-stage-search span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mem-stage-search kbd {
  flex: 0 0 auto;
  padding: 1px 7px;
  border: 1px solid rgba(241, 231, 210, .25);
  border-radius: 3px;
  font: 600 12px/1.5 var(--ink-font);
  color: var(--stage-muted);
}

.mem-stage-routes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  width: 100%;
}

.mem-home-page .mem-stage-routes a {
  position: relative;
  z-index: 0;
  isolation: isolate;
  display: grid;
  justify-items: center;
  gap: 1px;
  padding: 12px 16px 13px;
  color: var(--stage-ivory);
  text-decoration: none;
  transition: transform .14s ease-out;
}

.mem-stage-routes strong { font-size: 18px; font-weight: 800; line-height: 1.3; letter-spacing: .06em; }
.mem-stage-routes span { font-size: 12.5px; line-height: 1.4; color: var(--stage-muted); }

/* Primary: flat curtain crimson with the art's black ink line. */
.mem-stage-routes a.is-primary .mem-cut path { fill: #a3231d; stroke: #0d0806; stroke-width: 2.5px; }
.mem-stage-routes a.is-primary span { color: #f1cdb6; }

.mem-home-page .mem-stage-routes a:hover { transform: translateY(-2px); }
.mem-stage-routes a:hover .mem-cut path { fill: rgba(255, 238, 210, .07); stroke: rgba(241, 231, 210, .6); }
.mem-stage-routes a.is-primary:hover .mem-cut path { fill: #b92c24; stroke: #0d0806; }
.mem-home-page .mem-stage-routes a:active { transform: translateY(0); }
.mem-home-page .mem-stage-routes a:focus-visible { outline: 2px solid var(--stage-brass); outline-offset: 4px; }

@media (prefers-reduced-motion: reduce) {
  .mem-home-page .mem-stage-routes a:hover { transform: none; }
  .VPNavBarSearch #local-search { transition: none; }
}

@media (max-width: 640px) {
  .mem-stage { padding: 10px 8px 24px; }
  .mem-stage-art { width: 100%; }
  .mem-stage-bill { gap: 10px; padding: 0 8px; }
  .mem-home-page .mem-stage-tagline { font-size: 13.5px; }
  .mem-stage-search { min-height: 46px; font-size: 14px; }
  .mem-stage-search kbd { display: none; }
  .mem-stage-routes { gap: 10px; }
  .mem-home-page .mem-stage-routes a { padding: 10px 8px 11px; }
  .mem-stage-routes strong { font-size: 16px; }
  .mem-stage-routes span { font-size: 12px; }
}
</style>
