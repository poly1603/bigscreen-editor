<template>
  <div class="bs-widget-bg-panel" :style="wrapperStyle">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%',
  background: props.config.bgColor,
  border: `${props.config.borderWidth}px solid ${props.config.borderColor}`,
  borderRadius: `${props.config.borderRadius}px`,
  backdropFilter: props.config.blur ? `blur(${props.config.blur}px)` : undefined,
  boxShadow: props.config.glowColor !== 'transparent' ? `0 0 20px ${props.config.glowColor}` : undefined,
}))
</script>
