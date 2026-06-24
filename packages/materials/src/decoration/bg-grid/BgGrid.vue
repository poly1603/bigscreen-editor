<template>
  <div class="bs-widget-bg-grid" :style="wrapperStyle" />
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const wrapperStyle = computed(() => ({
  width: '100%', height: '100%',
  background: `${props.config.bgColor} repeating-linear-gradient(0deg, ${props.config.color} 0 1px, transparent 1px ${props.config.gridSize}px), repeating-linear-gradient(90deg, ${props.config.color} 0 1px, transparent 1px ${props.config.gridSize}px)`,
  animation: props.config.animate ? 'gridFlow 4s linear infinite' : 'none',
}))
</script>
