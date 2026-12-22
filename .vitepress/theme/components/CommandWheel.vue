<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { useWikiLocale } from '../../data/locale.js'
import { focusProgrammatically } from '../focus-utils.js'

const { t } = useWikiLocale()

// Reusable clickable radial command wheel for 5 / 8 / 10 / 12 slot follower wheels
// (Radiant Will 5, Northern Crown Beacon 8, Sage Chessboard 10, Herald Will 12).
const props = defineProps({
  slots: { type: Array, required: true },
  modelValue: { type: String, default: '' },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  detailAnchorId: { type: String, default: '' },
  iconSet: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue', 'select'])

const internalId = ref(props.modelValue || props.slots[0]?.id || '')
const hoveredId = ref('')
const mounted = ref(false)
const reducedMotion = ref(false)

let mq = null
const syncMotion = () => {
  reducedMotion.value = Boolean(mq?.matches)
}

onMounted(() => {
  mounted.value = true
  if (typeof window !== 'undefined' && window.matchMedia) {
    mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    syncMotion()
    mq.addEventListener?.('change', syncMotion)
  }
})

onUnmounted(() => {
  mq?.removeEventListener?.('change', syncMotion)
})

const selectedId = computed({
  get: () => props.modelValue || internalId.value,
  set: (val) => {
    internalId.value = val
    emit('update:modelValue', val)
    emit('select', val)
  },
})

const hasIcons = computed(() => Boolean(props.iconSet) || props.slots.some(s => s.icon))
const centerSlot = computed(() => props.slots.find(s => s.slotType === 'center') || null)
const ringSlots = computed(() => props.slots.filter(s => s.slotType !== 'center'))
const activeSlot = computed(() => props.slots.find(s => s.id === selectedId.value) || props.slots[0] || null)

const isDense = computed(() => ringSlots.value.length >= 9)

const resolveSet = (slot) => {
  if (slot.iconSet) return slot.iconSet
  if (props.iconSet === 'yue-tactics' && slot.id === 'recall') return 'yue-normal'
  return props.iconSet
}

const slotStaticSrc = (slot) => {
  if (!slot) return ''
  if (slot.icon) return withBase(slot.icon)
  const set = resolveSet(slot)
  return set ? withBase(`/wheels/${set}/${slot.id}.webp`) : ''
}

const slotAnimSrc = (slot) => {
  if (!slot) return ''
  if (slot.animIcon) return withBase(slot.animIcon)
  const set = resolveSet(slot)
  return set ? withBase(`/wheels/${set}/${slot.id}_focus.webp`) : ''
}

const canAnimate = computed(() => mounted.value && !reducedMotion.value)

const nodeIconSrc = (slot) => {
  const isLive = canAnimate.value && (selectedId.value === slot.id || hoveredId.value === slot.id)
  return isLive ? slotAnimSrc(slot) : slotStaticSrc(slot)
}

const inspectorIconSrc = computed(() => {
  if (!activeSlot.value || !hasIcons.value) return ''
  return canAnimate.value ? slotAnimSrc(activeSlot.value) : slotStaticSrc(activeSlot.value)
})

const orbitRadiusPct = computed(() => {
  const count = ringSlots.value.length
  if (!hasIcons.value) {
    return count >= 9 ? 41.5 : count >= 7 ? 37 : 34
  }
  if (!centerSlot.value) return 36
  if (count >= 9) return 41.5
  if (count >= 7) return 40.5
  return 39.5
})

const orbitRadiusSvg = computed(() => Number((orbitRadiusPct.value * 3.2).toFixed(1)))

const coreRadiusSvg = computed(() => {
  if (!hasIcons.value) return 46
  if (isDense.value) return 44
  return props.iconSet === 'yue-tactics' ? 48 : 46
})

const positionedRing = computed(() => {
  const count = ringSlots.value.length
  const radiusPct = orbitRadiusPct.value
  const rSvg = orbitRadiusSvg.value
  return ringSlots.value.map((slot, index) => {
    const deg = typeof slot.angle === 'number'
      ? slot.angle
      : (-90 + (360 / Math.max(1, count)) * index)
    const rad = (deg * Math.PI) / 180
    const x = 50 + radiusPct * Math.cos(rad)
    const y = 50 + radiusPct * Math.sin(rad)
    return {
      ...slot,
      x: `${x.toFixed(2)}%`,
      y: `${y.toFixed(2)}%`,
      lineX2: (160 + rSvg * Math.cos(rad)).toFixed(1),
      lineY2: (160 + rSvg * Math.sin(rad)).toFixed(1),
    }
  })
})

const detailRef = ref(null)

const pickSlot = (id) => {
  selectedId.value = id
  // On mobile viewports, if the detail card sits below the fold, scroll it smoothly into view.
  if (typeof window !== 'undefined' && window.innerWidth < 768 && detailRef.value) {
    const rect = detailRef.value.getBoundingClientRect()
    if (rect.top > window.innerHeight - 90) {
      detailRef.value.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'nearest',
      })
    }
  }
}

const jumpToDetail = (targetId) => {
  const el = document.getElementById(targetId)
  if (!el) return
  el.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'center',
  })
  focusProgrammatically(el, { preventScroll: true })
}
</script>

<template>
  <div class="cmd-workbench" :class="{ 'has-icons': hasIcons }">
    <div class="cmd-wheel-panel">
      <div class="cmd-wheel-head">
        <strong>{{ t(title) }}</strong>
        <span v-if="subtitle">{{ t(subtitle) }}</span>
      </div>

      <div
        class="cmd-wheel-stage"
        :class="{
          'is-dense': isDense,
          'has-icons': hasIcons,
          [`set-${iconSet}`]: Boolean(iconSet),
        }"
        role="group"
        :aria-label="t(title)"
      >
        <svg class="cmd-wheel-svg" viewBox="0 0 320 320" aria-hidden="true">
          <circle cx="160" cy="160" :r="hasIcons ? orbitRadiusSvg : 144" class="cw-ring-outer" />
          <circle v-if="!hasIcons" cx="160" cy="160" r="114" class="cw-ring-mid" />
          <circle v-if="centerSlot" cx="160" cy="160" :r="coreRadiusSvg" class="cw-ring-core" />
          <template v-if="!hasIcons">
            <line x1="160" y1="8" x2="160" y2="24" class="cw-tick" />
            <line x1="160" y1="296" x2="160" y2="312" class="cw-tick" />
            <line x1="8" y1="160" x2="24" y2="160" class="cw-tick" />
            <line x1="296" y1="160" x2="312" y2="160" class="cw-tick" />
          </template>
          <line
            v-for="item in positionedRing"
            :key="`ray-${item.id}`"
            x1="160"
            y1="160"
            :x2="item.lineX2"
            :y2="item.lineY2"
            class="cw-ray"
            :class="{ 'is-active': selectedId === item.id }"
          />
        </svg>

        <button
          v-if="centerSlot"
          type="button"
          class="cmd-wheel-node is-center"
          :class="{
            'is-active': selectedId === centerSlot.id,
            'has-icon': hasIcons,
          }"
          :aria-pressed="selectedId === centerSlot.id"
          @click="pickSlot(centerSlot.id)"
          @mouseenter="hoveredId = centerSlot.id"
          @mouseleave="hoveredId = ''"
          @focus="hoveredId = centerSlot.id"
          @blur="hoveredId = ''"
        >
          <span v-if="hasIcons" class="cw-sprite-box">
            <img
              class="cw-sprite"
              :src="nodeIconSrc(centerSlot)"
              alt=""
              decoding="async"
            />
          </span>
          <span class="cw-name">{{ t(centerSlot.wheelLabel || centerSlot.name) }}</span>
          <span v-if="!hasIcons && centerSlot.meta" class="cw-meta">{{ t(centerSlot.meta) }}</span>
        </button>

        <button
          v-for="item in positionedRing"
          :key="item.id"
          type="button"
          class="cmd-wheel-node is-ring"
          :class="{
            'is-active': selectedId === item.id,
            'is-accent': item.highlight === 'brass',
            'has-icon': hasIcons,
          }"
          :style="{ left: item.x, top: item.y }"
          :aria-pressed="selectedId === item.id"
          @click="pickSlot(item.id)"
          @mouseenter="hoveredId = item.id"
          @mouseleave="hoveredId = ''"
          @focus="hoveredId = item.id"
          @blur="hoveredId = ''"
        >
          <span v-if="hasIcons" class="cw-sprite-box">
            <img
              class="cw-sprite"
              :src="nodeIconSrc(item)"
              alt=""
              decoding="async"
            />
          </span>
          <span class="cw-name">{{ t(item.wheelLabel || item.name) }}</span>
          <span v-if="!hasIcons && item.meta" class="cw-meta">{{ t(item.meta) }}</span>
        </button>
      </div>
    </div>

    <aside v-if="activeSlot" ref="detailRef" class="cmd-inspector" aria-live="polite">
      <div class="cmd-insp-top">
        <div class="cmd-insp-head" :class="{ 'has-icon': hasIcons }">
          <div v-if="hasIcons" class="cmd-insp-stage" :class="`set-${resolveSet(activeSlot)}`">
            <img
              :key="inspectorIconSrc"
              class="cmd-insp-sprite"
              :src="inspectorIconSrc"
              alt=""
              decoding="async"
            />
          </div>
          <div class="cmd-insp-titles">
            <p class="cmd-insp-name">{{ t(activeSlot.name) }}</p>
            <div v-if="activeSlot.tag || (hasIcons && activeSlot.meta)" class="cmd-insp-tags">
              <span v-if="activeSlot.tag" class="cmd-insp-badge">{{ t(activeSlot.tag) }}</span>
              <span v-if="hasIcons && activeSlot.meta" class="cmd-insp-meta">{{ t(activeSlot.meta) }}</span>
            </div>
          </div>
        </div>

        <p class="cmd-insp-summary">{{ t(activeSlot.summary) }}</p>
      </div>

      <dl v-if="activeSlot.metrics?.length" class="cmd-insp-kpis">
        <div v-for="m in activeSlot.metrics" :key="m.label">
          <dt>{{ t(m.label) }}</dt>
          <dd>{{ t(m.value) }}</dd>
        </div>
      </dl>

      <details v-if="activeSlot.details?.length" class="cmd-insp-details" open>
        <summary>{{ t('机制细则与边界') }}</summary>
        <ul>
          <li v-for="line in activeSlot.details" :key="line">{{ t(line) }}</li>
        </ul>
      </details>

      <div v-if="activeSlot.jumpTarget" class="cmd-insp-foot">
        <button
          type="button"
          class="cmd-jump-btn"
          @click="jumpToDetail(activeSlot.jumpTarget)"
        >
          {{ t(activeSlot.jumpLabel || '查看详细对比') }} ↓
        </button>
      </div>
    </aside>
  </div>
</template>
