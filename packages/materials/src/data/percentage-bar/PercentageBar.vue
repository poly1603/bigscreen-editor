<template>
  <div class="bs-widget-percentage-bar" :style="wrapperStyle">
    <div v-for="(item, i) in items" :key="i" class="bs-pbar-item">
      <div v-if="config.showLabel" class="bs-pbar-label">
        <span>{{ item.label }}</span>
        <span v-if="config.showPercent">{{ item.value }}%</span>
      </div>
      <div class="bs-pbar-track" :style="trackStyle">
        <div class="bs-pbar-fill" :style="fillStyle(item)" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const items = computed(() => {
  try { return typeof props.config.items === 'string' ? JSON.parse(props.config.items) : (props.config.items || []) }
  catch { return [] }
})
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', gap: '10px', padding: '8px' }))
const trackStyle = computed(() => ({ width: '100%', height: `${props.config.barHeight}px`, background: 'rgba(255,255,255,0.08)', borderRadius: `${props.config.barHeight / 2}px`, overflow: 'hidden' }))
const fillStyle = (item: any) => ({
  width: `${item.value}%`, height: '100%', background: item.color || '#00d4ff', borderRadius: `${props.config.barHeight / 2}px`,
  transition: props.config.animate ? 'width 0.8s ease' : 'none',
})
</script>
