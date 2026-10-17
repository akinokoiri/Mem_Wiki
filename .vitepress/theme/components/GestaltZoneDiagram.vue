<script setup>
// Where Mangelune's three Gestalt Fields land, as a top-down schematic. The
// finished picture is always shown; "play" replays the order at the ~0.8 s
// rhythm described on the page. Reduced-motion readers get the static picture.
import { ref, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
const { t } = useWikiLocale()

const shown = ref(3)
const playing = ref(false)
let timers = []
const clear = () => { timers.forEach(clearTimeout); timers = [] }
function play() {
  clear()
  if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) { shown.value = 3; return }
  playing.value = true
  shown.value = 0
  ;[1, 2, 3].forEach((step, index) => timers.push(setTimeout(() => { shown.value = step }, 300 + index * 800)))
  timers.push(setTimeout(() => { playing.value = false }, 300 + 2 * 800 + 400))
}
onBeforeUnmount(clear)
</script>

<template>
  <figure class="mechanic-diagram">
    <svg viewBox="0 0 760 345" role="img" :aria-label="t('示意图：虚影侵蚀区的三个落点。第一个落在芒伊月与目标的连线上，第二、三个按目标的位置与移动方向封住两侧，彼此间隔约 0.8 秒。')">
      <defs>
        <pattern id="gestalt-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" class="md-hatch" /></pattern>
        <marker id="gestalt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="md-ink-fill" /></marker>
      </defs>
      <line x1="120" y1="160" x2="560" y2="160" class="md-guide" />
      <g class="md-zone" :class="{ 'is-on': shown >= 1 }"><circle cx="335" cy="160" r="50" /><text x="335" y="167" text-anchor="middle">1</text></g>
      <g class="md-zone" :class="{ 'is-on': shown >= 2 }"><circle cx="560" cy="58" r="50" /><text x="560" y="65" text-anchor="middle">2</text></g>
      <g class="md-zone" :class="{ 'is-on': shown >= 3 }"><circle cx="560" cy="262" r="50" /><text x="560" y="269" text-anchor="middle">3</text></g>
      <image :href="withBase('/icons/icon_mem_yue.webp')" x="92" y="132" width="56" height="56" />
      <text x="120" y="210" text-anchor="middle" class="md-label">{{ t('芒伊月') }}</text>
      <circle cx="560" cy="160" r="9" class="md-target" />
      <text x="560" y="192" text-anchor="middle" class="md-label md-target-text">{{ t('目标') }}</text>
      <line x1="574" y1="160" x2="640" y2="160" class="md-arrow" marker-end="url(#gestalt-arrow)" />
      <text x="648" y="165" class="md-note">{{ t('移动方向') }}</text>
      <text x="335" y="232" text-anchor="middle" class="md-note">{{ t('落在连线上') }}</text>
      <text x="622" y="36" class="md-note">{{ t('封住一侧') }}</text>
      <text x="622" y="292" class="md-note">{{ t('封住另一侧') }}</text>
      <line x1="335" y1="335" x2="560" y2="335" class="md-guide-solid" />
      <path d="M335 329v12M447 329v12M560 329v12" class="md-guide-solid" />
      <text x="391" y="326" text-anchor="middle" class="md-note">{{ t('约 0.8 秒') }}</text>
      <text x="503" y="326" text-anchor="middle" class="md-note">{{ t('约 0.8 秒') }}</text>
    </svg>
    <figcaption>
      <span>{{ t('示意图，非精确比例。斜线区域进入伤害阶段后持续 3 秒。') }}</span>
      <button type="button" :disabled="playing" @click="play">{{ playing ? t('演示中…') : t('播放落点顺序') }}</button>
    </figcaption>
  </figure>
</template>
