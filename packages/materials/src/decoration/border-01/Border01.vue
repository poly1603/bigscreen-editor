<template>
  <div class="bs-widget-border-01" :style="wrapperStyle">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%',
  border: `${props.config.borderWidth}px solid ${props.config.color}`,
  borderRadius: `${props.config.cornerRadius}px`,
  boxShadow: `0 0 ${props.config.glowSize}px ${props.config.glowColor}, inset 0 0 ${props.config.glowSize}px ${props.config.glowColor}`,
  background: props.config.bgColor,
  animation: props.config.animate ? 'borderGlow 2s ease-in-out infinite' : 'none',
  position: 'relative' as const,
}))
</script>
