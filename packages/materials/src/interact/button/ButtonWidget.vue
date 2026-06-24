<template>
  <button class="bs-widget-button" :style="btnStyle">
    <span v-if="config.icon">{{ config.icon }}</span>
    <span>{{ config.text }}</span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const sizes: Record<string, { h: number; px: string; fs: number }> = {
  small: { h: 28, px: '12px', fs: 12 },
  medium: { h: 36, px: '16px', fs: 14 },
  large: { h: 44, px: '24px', fs: 16 },
}

const colors: Record<string, { bg: string; border: string; color: string }> = {
  primary: { bg: '#00d4ff', border: '#00d4ff', color: '#fff' },
  default: { bg: 'transparent', border: 'rgba(0,212,255,0.3)', color: '#00d4ff' },
  danger: { bg: '#ff4757', border: '#ff4757', color: '#fff' },
}

const btnStyle = computed(() => {
  const s = sizes[props.config.size] || sizes.medium
  const c = colors[props.config.type] || colors.primary
  return {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
    height: `${s.h}px`, padding: `0 ${s.px}`, fontSize: `${s.fs}px`,
    background: c.bg, border: `1px solid ${c.border}`, color: c.color,
    borderRadius: '6px', cursor: 'pointer', whiteSpace: 'nowrap' as const,
    width: props.config.block ? '100%' : 'auto',
    transition: 'all 0.2s',
  }
})
</script>
