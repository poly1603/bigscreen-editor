<template>
  <div class="bs-widget-title-01" :style="wrapperStyle">
    <div class="bs-title-deco-line" :style="decoLineStyle" />
    <span class="bs-title-text" :style="textStyle">{{ config.text }}</span>
    <div class="bs-title-deco-line-right" :style="decoLineRightStyle" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: '12px',
  justifyContent: config.position === 'center' ? 'center' : config.position === 'right' ? 'flex-end' : 'flex-start',
}))

const config = computed(() => props.config).value

const textStyle = computed(() => ({
  fontSize: `${config.fontSize}px`, color: config.color, fontWeight: config.fontWeight,
  whiteSpace: 'nowrap' as const, letterSpacing: '2px',
}))

const decoLineStyle = computed(() => ({
  width: '24px', height: '3px', background: `linear-gradient(90deg, ${config.decoColor}, transparent)`,
  borderRadius: '2px', flexShrink: 0,
}))

const decoLineRightStyle = computed(() => ({
  flex: 1, height: '1px', background: `linear-gradient(90deg, ${config.decoColor}60, transparent)`,
}))
</script>
