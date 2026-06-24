<template>
  <div class="bs-widget-bg-particle" :style="wrapperStyle">
    <div v-for="i in config.count" :key="i" class="bs-particle" :style="particleStyle(i)" />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', position: 'relative' as const, overflow: 'hidden' }))
const particleStyle = (i: number) => {
  const x = (i * 37) % 100, y = (i * 53) % 100, delay = (i * 0.3) % props.config.speed
  return {
    position: 'absolute' as const, left: `${x}%`, top: `${y}%`,
    width: `${props.config.size}px`, height: `${props.config.size}px`,
    background: props.config.color, borderRadius: '50%', opacity: 0.6,
    animation: `particleFloat ${props.config.speed}s ease-in-out ${delay}s infinite`,
  }
}
</script>
