<script setup>
import { ref, computed, reactive, onMounted, onUnmounted } from 'vue'
import { useWikiLocale } from '../../data/locale.js'
import { SECOND_PERSON_META, SECOND_PERSON_NODES } from '../../data/second-person-meta.js'
import ComparisonTable from './ComparisonTable.vue'

const { isEnglish } = useWikiLocale()
const lang = computed(() => (isEnglish.value ? 'en' : 'zh'))
const tableMeta = SECOND_PERSON_META.table
const storageKey = `${SECOND_PERSON_META.storagePrefix}${tableMeta.storageKey}`

const detailsEl = ref(null)
const isHydrated = ref(false)
const hasOpened = ref(false)
const allRevealed = ref(true) // SSR defaults to full readable table; client conceals on first visit.
const revealedIds = reactive(new Set())
const switchingVoice = ref(false)
const voiceMode = ref('concealed') // 'concealed' | 'revealed'

let switchTimer = null

const unsaidIds = SECOND_PERSON_NODES.filter(node => node.unsaid !== null).map(node => node.id)

const voiceText = computed(() => {
  const key = voiceMode.value === 'revealed' ? 'voiceRevealed' : 'voiceConcealed'
  return tableMeta[key][lang.value]
})

const showRevealAllButton = computed(() => isHydrated.value && !allRevealed.value)

function onToggle() {
  if (detailsEl.value?.open) {
    hasOpened.value = true
  }
}

function isNodeRevealed(node) {
  if (!node.unsaid) return true
  if (!isHydrated.value || allRevealed.value) return true
  return revealedIds.has(node.id)
}

function transitionToRevealedVoice() {
  if (voiceMode.value === 'revealed') return
  clearTimeout(switchTimer)
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    voiceMode.value = 'revealed'
    return
  }
  switchingVoice.value = true
  switchTimer = window.setTimeout(() => {
    voiceMode.value = 'revealed'
    switchingVoice.value = false
  }, 340)
}

function persistRevealed() {
  try {
    window.localStorage.setItem(storageKey, '1')
  } catch {
    // Ignore storage errors.
  }
}

function revealAll() {
  allRevealed.value = true
  for (const id of unsaidIds) revealedIds.add(id)
  persistRevealed()
  transitionToRevealedVoice()
}

function revealSingle(id) {
  revealedIds.add(id)
  if (unsaidIds.every(item => revealedIds.has(item))) {
    allRevealed.value = true
    persistRevealed()
    transitionToRevealedVoice()
  }
}

function replayAllPrompts() {
  try {
    const keys = [
      storageKey,
      `${SECOND_PERSON_META.storagePrefix}${SECOND_PERSON_META.cues.settings.storageKey}`,
      `${SECOND_PERSON_META.storagePrefix}${SECOND_PERSON_META.cues.detach.storageKey}`,
    ]
    for (const key of keys) window.localStorage.removeItem(key)
  } catch {
    // Ignore storage errors.
  }
  revealedIds.clear()
  allRevealed.value = false
  voiceMode.value = 'concealed'
  switchingVoice.value = false
  if (detailsEl.value) detailsEl.value.open = true
  window.dispatchEvent(new Event('mem-wiki-sp-replay'))
}

onMounted(() => {
  let alreadyRevealed = false
  try {
    alreadyRevealed = window.localStorage.getItem(storageKey) === '1'
  } catch {
    alreadyRevealed = false
  }
  isHydrated.value = true
  allRevealed.value = alreadyRevealed
  voiceMode.value = alreadyRevealed ? 'revealed' : 'concealed'
})

onUnmounted(() => {
  clearTimeout(switchTimer)
})
</script>

<template>
  <details ref="detailsEl" class="archive-disclosure" @toggle="onToggle">
    <summary>
      {{ tableMeta.summary[lang] }}
      <span class="disclosure-description">{{ tableMeta.summaryNote[lang] }}</span>
    </summary>
    <div class="archive-disclosure-body">
      <div class="sp-table-banner" aria-live="polite">
        <p
          class="sp-table-banner-voice"
          :class="{ 'is-switching': switchingVoice, 'is-entered': hasOpened }"
        >
          {{ voiceText }}
        </p>
        <button
          v-if="showRevealAllButton"
          type="button"
          class="sp-table-action"
          @click="revealAll"
        >
          {{ tableMeta.revealAll[lang] }}
        </button>
      </div>

      <ComparisonTable label-id="second-person-nodes">
        <table>
          <thead>
            <tr>
              <th>{{ tableMeta.headers[lang][0] }}</th>
              <th style="text-align: center">{{ tableMeta.headers[lang][1] }}</th>
              <th style="text-align: center">{{ tableMeta.headers[lang][2] }}</th>
              <th>{{ tableMeta.headers[lang][3] }}</th>
              <th>{{ tableMeta.headers[lang][4] }}</th>
              <th>{{ tableMeta.headers[lang][5] }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="node in SECOND_PERSON_NODES" :key="node.id">
              <td>{{ node.trigger[lang] }}</td>
              <td style="text-align: center">
                <strong v-if="node.repeat">{{ tableMeta.repeatLabel.repeatable[lang] }}</strong>
                <template v-else>{{ tableMeta.repeatLabel.once[lang] }}</template>
              </td>
              <td style="text-align: center">{{ node.position[lang] }}</td>
              <td>{{ node.highlight[lang] }}</td>
              <td>
                <ul v-if="node.variants" class="sp-variant-list">
                  <li v-for="item in node.variants[lang]" :key="item.label">
                    {{ item.label }}{{ isEnglish ? ': ' : '：' }}{{ item.text }}
                  </li>
                </ul>
                <template v-else>{{ node.line[lang] }}</template>
              </td>
              <td class="sp-unsaid-cell">
                <span v-if="!node.unsaid" class="sp-unsaid-none">{{ tableMeta.noneLabel }}</span>
                <button
                  v-else-if="!isNodeRevealed(node)"
                  type="button"
                  class="sp-aside-veil"
                  @click="revealSingle(node.id)"
                >
                  {{ tableMeta.revealCellHint[lang] }}
                </button>
                <span v-else class="sp-aside-revealed">{{ node.unsaid[lang] }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </ComparisonTable>

      <div v-if="isHydrated" class="sp-table-footer">
        <button type="button" class="sp-table-replay" @click="replayAllPrompts">
          {{ tableMeta.replay[lang] }}
        </button>
      </div>
    </div>
  </details>
</template>
