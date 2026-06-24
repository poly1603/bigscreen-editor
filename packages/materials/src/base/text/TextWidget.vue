<template>
  <div class="bs-widget-text" :style="wrapperStyle">
    <div v-if="config.marquee" class="bs-text-marquee" :style="marqueeStyle">
      {{ config.content }}
    </div>
    <div v-else :style="textStyle">{{ config.content }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  config: Record<string, any>
  data?: any
  editing?: boolean
}>()

const wrapperStyle = computed(() => ({
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: props.config.textAlign === 'center' ? 'center' : props.config.textAlign === 'right' ? 'flex-end' : 'flex-start',
}))

const textStyle = computed(() => {
  const s: Record<string, any> = {
    fontSize: `${props.config.fontSize}px`,
    fontWeight: props.config.fontWeight,
    color: props.config.color,
    textAlign: props.config.textAlign,
    lineHeight: props.config.lineHeight,
    letterSpacing: `${props.config.letterSpacing}px`,
    wordBreak: 'break-all',
  }
  if (props.config.textShadow) {
    s.textShadow = `0 0 10px ${props.config.textShadowColor}`
  }
  if (props.config.gradient) {
    const colors = props.config.gradientColors || ['#00d4ff', '#00ff88']
    s.background = `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`
    s.WebkitBackgroundClip = 'text'
    s.WebkitTextFillColor = 'transparent'
  }
  return s
})

const marqueeStyle = computed(() => ({
  whiteSpace: 'nowrap' as const,
  animation: `marquee ${props.config.marqueeSpeed || 3}s linear infinite`,
}))
</script>
