<template>
  <div class="bs-widget-border-04" :style="wrapperStyle">
    <div class="bs-border-scan" :style="scanStyle" />
    <slot />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', position: 'relative' as const, overflow: 'hidden',
  background: props.config.bgColor, borderRadius: `${props.config.borderRadius}px`,
  border: `1px solid ${props.config.color}30`,
}))
const scanStyle = computed(() => ({
  position: 'absolute' as const, inset: '-2px', borderRadius: `${props.config.borderRadius}px`,
  background: `conic-gradient(from 0deg, transparent 0%, ${props.config.color} 10%, transparent 20%)`,
  animation: `borderScan ${props.config.speed}s linear infinite`,
  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
  maskComposite: 'exclude', WebkitMaskComposite: 'xor',
  padding: '2px',
}))
</script>
