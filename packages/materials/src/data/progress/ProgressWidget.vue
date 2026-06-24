<template>
  <div class="bs-widget-progress" :style="wrapperStyle">
    <div v-if="config.variant === 'line'" class="bs-progress-line" :style="trackStyle">
      <div class="bs-progress-fill" :style="fillStyle" />
    </div>
    <svg v-else viewBox="0 0 100 100" :style="circleStyle">
      <circle cx="50" cy="50" r="45" fill="none" :stroke="config.bgColor" stroke-width="8" />
      <circle cx="50" cy="50" r="45" fill="none" :stroke="config.color" stroke-width="8"
        stroke-linecap="round" :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset" transform="rotate(-90 50 50)" />
    </svg>
    <span v-if="config.showText" class="bs-progress-text" :style="textStyle">{{ val }}%</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any>; data?: any }>()
const val = computed(() => Math.min(100, Math.max(0, Number(props.data?.value ?? props.config.value ?? 0))))
const circumference = 2 * Math.PI * 45
const dashOffset = computed(() => circumference * (1 - val.value / 100))

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: '12px',
}))
const trackStyle = computed(() => ({
  flex: 1, height: `${props.config.height}px`, background: props.config.bgColor,
  borderRadius: props.config.round ? `${props.config.height / 2}px` : '0', overflow: 'hidden',
}))
const fillStyle = computed(() => ({
  width: `${val.value}%`, height: '100%', background: `linear-gradient(90deg, ${props.config.color}, ${props.config.color}88)`,
  borderRadius: props.config.round ? `${props.config.height / 2}px` : '0', transition: 'width 0.6s ease',
}))
const circleStyle = computed(() => ({ width: '80px', height: '80px' }))
const textStyle = computed(() => ({
  fontSize: '14px', color: props.config.color, fontWeight: 'bold', minWidth: '40px', textAlign: 'right' as const,
}))
</script>
