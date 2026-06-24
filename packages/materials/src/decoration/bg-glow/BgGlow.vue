<template>
  <div class="bs-widget-bg-glow" :style="wrapperStyle" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%',
  background: `radial-gradient(ellipse at center, ${props.config.color}${Math.round(props.config.opacity * 255).toString(16).padStart(2, '0')} 0%, transparent ${props.config.size}%)`,
  animation: props.config.animate ? 'glowBreathe 3s ease-in-out infinite' : 'none',
}))
</script>
