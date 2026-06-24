<template>
  <div class="bs-widget-border-02" :style="wrapperStyle">
    <div class="bs-border-corner bs-border-corner-tl" :style="cornerStyle('top-left')" />
    <div class="bs-border-corner bs-border-corner-tr" :style="cornerStyle('top-right')" />
    <div class="bs-border-corner bs-border-corner-bl" :style="cornerStyle('bottom-left')" />
    <div class="bs-border-corner bs-border-corner-br" :style="cornerStyle('bottom-right')" />
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', position: 'relative' as const,
  background: props.config.bgColor, overflow: 'hidden',
}))

const cornerStyle = (pos: string) => {
  const s = props.config.cornerSize
  const c = props.config.color
  const w = props.config.borderWidth
  const base: Record<string, any> = { position: 'absolute', width: `${s}px`, height: `${s}px` }

  if (pos === 'top-left') { base.top = 0; base.left = 0; base.borderTop = `${w}px solid ${c}`; base.borderLeft = `${w}px solid ${c}` }
  if (pos === 'top-right') { base.top = 0; base.right = 0; base.borderTop = `${w}px solid ${c}`; base.borderRight = `${w}px solid ${c}` }
  if (pos === 'bottom-left') { base.bottom = 0; base.left = 0; base.borderBottom = `${w}px solid ${c}`; base.borderLeft = `${w}px solid ${c}` }
  if (pos === 'bottom-right') { base.bottom = 0; base.right = 0; base.borderBottom = `${w}px solid ${c}`; base.borderRight = `${w}px solid ${c}` }

  return base
}
</script>
