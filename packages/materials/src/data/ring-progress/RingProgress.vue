<template>
  <div class="bs-widget-ring-progress" :style="wrapperStyle">
    <svg viewBox="0 0 100 100" :style="svgStyle">
      <circle cx="50" cy="50" r="42" fill="none" :stroke="config.bgColor" :stroke-width="config.lineWidth" />
      <circle cx="50" cy="50" r="42" fill="none" :stroke="config.color" :stroke-width="config.lineWidth"
        stroke-linecap="round" :stroke-dasharray="circumference" :stroke-dashoffset="dashOffset"
        transform="rotate(-90 50 50)" style="transition: stroke-dashoffset 0.6s ease;" />
    </svg>
    <div v-if="config.showText" class="bs-ring-text" :style="textStyle">
      <span class="bs-ring-value">{{ val }}%</span>
      <span class="bs-ring-label">{{ config.label }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any>; data?: any }>()
const val = computed(() => Math.min(100, Math.max(0, Number(props.data?.value ?? props.config.value ?? 0))))
const circumference = 2 * Math.PI * 42
const dashOffset = computed(() => circumference * (1 - val.value / 100))
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center' }))
const svgStyle = computed(() => ({ width: '80%', maxWidth: '160px' }))
const textStyle = computed(() => ({ textAlign: 'center' as const, marginTop: '8px' }))
</script>
