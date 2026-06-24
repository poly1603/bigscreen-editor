<template>
  <div class="bs-widget-marquee" :style="wrapperStyle">
    <div class="bs-marquee-track" :style="trackStyle">
      <span :style="textStyle">{{ config.content }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', overflow: 'hidden', background: props.config.bgColor,
  display: 'flex', alignItems: 'center',
}))

const trackStyle = computed(() => ({
  display: 'flex', whiteSpace: 'nowrap' as const,
  animation: `marquee-${props.config.direction} ${props.config.speed || 50}s linear infinite`,
}))

const textStyle = computed(() => ({
  fontSize: `${props.config.fontSize}px`, color: props.config.color,
  whiteSpace: 'nowrap' as const, paddingRight: '100px',
}))
</script>
