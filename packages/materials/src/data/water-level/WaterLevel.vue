<template>
  <div class="bs-widget-water-level" :style="wrapperStyle">
    <div class="bs-water-container" :style="containerStyle">
      <div class="bs-water-fill" :style="fillStyle" />
      <div v-if="config.wave" class="bs-water-wave" :style="waveStyle" />
    </div>
    <div v-if="config.showText" class="bs-water-text" :style="textStyle">{{ val }}%</div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any>; data?: any }>()
const val = computed(() => Math.min(100, Math.max(0, Number(props.data?.value ?? props.config.value ?? 0))))
const isCircle = computed(() => props.config.shape === 'circle')
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center', gap: '8px' }))
const containerStyle = computed(() => ({
  width: '80%', aspectRatio: '1', position: 'relative' as const, overflow: 'hidden',
  borderRadius: isCircle.value ? '50%' : '8px', border: `2px solid ${props.config.color}40`,
  background: props.config.bgColor,
}))
const fillStyle = computed(() => ({
  position: 'absolute' as const, bottom: 0, left: 0, right: 0,
  height: `${val.value}%`, background: `linear-gradient(180deg, ${props.config.color}80, ${props.config.color})`,
  transition: 'height 0.6s ease',
}))
const waveStyle = computed(() => ({
  position: 'absolute' as const, top: `${100 - val.value}%`, left: '-50%', width: '200%', height: '20px',
  background: `radial-gradient(ellipse at center, ${props.config.color}40, transparent 70%)`,
  animation: 'waterWave 2s ease-in-out infinite',
}))
const textStyle = computed(() => ({
  fontSize: '24px', color: props.config.color, fontWeight: 'bold',
  fontFamily: "var(--bs-font-number, 'DIN Alternate Bold', sans-serif)",
}))
</script>
