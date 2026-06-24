<template>
  <div class="bs-widget-border-03" :style="wrapperStyle">
    <slot />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', position: 'relative' as const,
  background: props.config.bgColor, borderRadius: `${props.config.borderRadius}px`,
  padding: `${props.config.borderWidth}px`,
  backgroundImage: `linear-gradient(135deg, ${props.config.color1}, ${props.config.color2})`,
  backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box',
  animation: props.config.animate ? 'borderRotate 3s linear infinite' : 'none',
}))
</script>
