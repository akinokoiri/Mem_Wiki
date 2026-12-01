<script setup>
import { withBase } from 'vitepress'
import { iconMap } from './icons.js'

defineProps({
  stat: { type: String, required: true },
})
</script>

<template>
  <span class="stat-rate"><img class="noun-icon" :src="withBase(iconMap[stat])" alt="" /><slot /></span>
</template>
