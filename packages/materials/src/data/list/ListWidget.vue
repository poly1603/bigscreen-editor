<template>
  <div class="bs-widget-list" :style="wrapperStyle">
    <div v-for="(item, i) in items" :key="i" class="bs-list-item" :style="itemStyle">
      <span v-if="config.showLevel" class="bs-list-level" :style="levelStyle(item.level)">●</span>
      <span class="bs-list-title" :style="{ fontSize: `${config.fontSize}px`, flex: 1 }">{{ item.title }}</span>
      <span v-if="config.showTime" class="bs-list-time" :style="{ fontSize: `${config.fontSize - 1}px`, color: 'rgba(255,255,255,0.4)' }">{{ item.time }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any>; data?: any }>()
const items = computed(() => {
  const d = props.data?.items || props.config.items
  try { return typeof d === 'string' ? JSON.parse(d) : (d || []) } catch { return [] }
})
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', overflow: 'hidden' }))
const itemStyle = computed(() => ({ display: 'flex', alignItems: 'center', gap: '8px', height: `${props.config.rowHeight}px`, padding: '0 12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }))
const levelColors: Record<string, string> = { info: '#00d4ff', success: '#00ff88', warning: '#ffb800', danger: '#ff4757' }
const levelStyle = (level: string) => ({ color: levelColors[level] || '#00d4ff', fontSize: '8px' })
</script>
