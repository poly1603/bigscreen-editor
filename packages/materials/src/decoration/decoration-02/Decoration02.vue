<template>
  <div class="bs-widget-decoration-02" :style="wrapperStyle">
    <div class="bs-deco-line" :style="lineStyle" />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }))
const lineStyle = computed(() => {
  const c = props.config.color
  if (props.config.style === 'dots') return { width: '100%', height: '2px', background: `repeating-linear-gradient(90deg, ${c} 0, ${c} 4px, transparent 4px, transparent 10px)`, animation: props.config.animate ? 'decoScroll 2s linear infinite' : 'none' }
  if (props.config.style === 'diamond') return { width: '100%', height: '8px', background: `repeating-linear-gradient(90deg, transparent 0, transparent 6px, ${c} 6px, ${c} 10px, transparent 10px, transparent 16px)`, clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', backgroundSize: '16px 8px' }
  return { width: '100%', height: '4px', background: `linear-gradient(90deg, transparent, ${c}, transparent)`, borderRadius: '2px' }
})
</script>
