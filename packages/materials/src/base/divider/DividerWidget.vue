<template>
  <div class="bs-widget-divider" :style="wrapperStyle">
    <div :style="lineStyle" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
}))

const lineStyle = computed(() => {
  const isH = props.config.direction === 'horizontal'
  const base: Record<string, any> = {
    [isH ? 'width' : 'height']: '100%',
    [isH ? 'height' : 'width']: `${props.config.thickness}px`,
    borderStyle: props.config.style,
  }
  if (props.config.gradient) {
    base.background = isH
      ? `linear-gradient(90deg, transparent, ${props.config.color}, transparent)`
      : `linear-gradient(180deg, transparent, ${props.config.color}, transparent)`
  } else {
    base.backgroundColor = props.config.color
  }
  return base
})
</script>
