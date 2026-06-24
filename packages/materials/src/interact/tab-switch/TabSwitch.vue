<template>
  <div class="bs-widget-tab-switch" :style="wrapperStyle">
    <div v-for="(item, i) in items" :key="i" class="bs-tab-item" :style="tabStyle(i)"
      @click="activeIdx = i">
      {{ item.label }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()
const activeIdx = ref(props.config.activeIndex || 0)

const items = computed(() => {
  try { return typeof props.config.items === 'string' ? JSON.parse(props.config.items) : (props.config.items || []) }
  catch { return [] }
})

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center',
  background: props.config.bgColor, borderRadius: `${props.config.borderRadius}px`, padding: '3px',
}))

const tabStyle = (i: number) => ({
  flex: 1, textAlign: 'center' as const, padding: '6px 12px', cursor: 'pointer',
  fontSize: `${props.config.fontSize}px`, borderRadius: `${props.config.borderRadius - 2}px`,
  color: i === activeIdx.value ? '#fff' : 'rgba(255,255,255,0.5)',
  background: i === activeIdx.value ? props.config.activeColor : 'transparent',
  transition: 'all 0.2s',
})
</script>
