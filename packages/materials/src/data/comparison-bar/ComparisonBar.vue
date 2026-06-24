<template>
  <div class="bs-widget-comparison-bar" :style="wrapperStyle">
    <div class="bs-cbar-header">
      <span :style="{ color: config.leftColor }">◀ {{ config.leftLabel }}</span>
      <span :style="{ color: config.rightColor }">{{ config.rightLabel }} ▶</span>
    </div>
    <div v-for="(item, i) in items" :key="i" class="bs-cbar-item">
      <span class="bs-cbar-label">{{ item.label }}</span>
      <div class="bs-cbar-row">
        <div class="bs-cbar-left" :style="leftStyle(item)" />
        <div class="bs-cbar-right" :style="rightStyle(item)" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const items = computed(() => { try { return typeof props.config.items === 'string' ? JSON.parse(props.config.items) : (props.config.items || []) } catch { return [] } })
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', gap: '8px', padding: '8px' }))
const leftStyle = (item: any) => ({ width: `${item.left}%`, height: `${props.config.barHeight}px`, background: props.config.leftColor, borderRadius: `${props.config.barHeight / 2}px 0 0 ${props.config.barHeight / 2}px`, marginLeft: 'auto', transition: 'width 0.6s ease' })
const rightStyle = (item: any) => ({ width: `${item.right}%`, height: `${props.config.barHeight}px`, background: props.config.rightColor, borderRadius: `0 ${props.config.barHeight / 2}px ${props.config.barHeight / 2}px 0`, transition: 'width 0.6s ease' })
</script>
