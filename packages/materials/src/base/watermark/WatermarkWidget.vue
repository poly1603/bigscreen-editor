<template>
  <div class="bs-widget-watermark" :style="wrapperStyle">
    <div class="bs-watermark-layer" :style="layerStyle" />
    <slot />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', position: 'relative' as const, overflow: 'hidden' }))
const layerStyle = computed(() => {
  const gap = props.config.density === 'dense' ? 80 : props.config.density === 'sparse' ? 200 : 140
  return {
    position: 'absolute' as const, inset: '-50%', zIndex: 9999, pointerEvents: 'none' as const,
    background: `repeating-linear-gradient(${props.config.rotate}deg, transparent, transparent ${gap}px, ${props.config.color} ${gap}px, ${props.config.color} ${gap + props.config.fontSize}px)`,
  }
})
</script>
