<template>
  <div class="bs-widget-decoration-01" :style="wrapperStyle">
    <div :style="lineStyle" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center',
}))

const lineStyle = computed(() => {
  const c = props.config.color
  const h = `${props.config.height}px`
  const base: Record<string, any> = { width: '100%', height: h, borderRadius: h }

  if (props.config.style === 'gradient') {
    base.background = `linear-gradient(90deg, transparent, ${c}, transparent)`
  } else if (props.config.style === 'double') {
    base.background = `linear-gradient(90deg, transparent, ${c}40, ${c}, ${c}40, transparent)`
    base.height = `${props.config.height * 3}px`
    base.backgroundSize = '100% 1px'
    base.backgroundRepeat = 'no-repeat'
    base.backgroundPosition = 'center'
  } else {
    base.background = c
  }

  if (props.config.animate) {
    base.animation = 'decoScan 2s linear infinite'
  }

  return base
})
</script>
