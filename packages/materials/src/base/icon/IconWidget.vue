<template>
  <div class="bs-widget-icon" :style="wrapperStyle">
    <span :style="iconStyle">{{ config.icon }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
}))

const iconStyle = computed(() => ({
  fontSize: `${props.config.size}px`,
  color: props.config.color,
  transform: `rotate(${props.config.rotate}deg)`,
  animation: props.config.spin ? 'spin 2s linear infinite' : props.config.pulse ? 'pulse 1.5s ease-in-out infinite' : 'none',
  display: 'inline-block',
}))
</script>
