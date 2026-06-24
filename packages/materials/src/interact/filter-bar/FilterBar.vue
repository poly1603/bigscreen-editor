<template>
  <div class="bs-widget-filter-bar" :style="wrapperStyle">
    <div v-for="(f, i) in filters" :key="i" class="bs-filter-item" :style="itemStyle(i)" @click="activeIdx = i">
      {{ f.label }}
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const activeIdx = ref(0)
const filters = computed(() => { try { return typeof props.config.filters === 'string' ? JSON.parse(props.config.filters) : (props.config.filters || []) } catch { return [] } })
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: '2px', padding: '0 4px', background: 'var(--bs-bg-card)', borderRadius: '6px' }))
const itemStyle = (i: number) => ({
  padding: '4px 14px', fontSize: `${props.config.fontSize}px`, cursor: 'pointer', borderRadius: '4px',
  color: i === activeIdx.value ? '#fff' : 'rgba(255,255,255,0.5)',
  background: i === activeIdx.value ? props.config.activeColor : 'transparent',
  transition: 'all 0.2s',
})
</script>
