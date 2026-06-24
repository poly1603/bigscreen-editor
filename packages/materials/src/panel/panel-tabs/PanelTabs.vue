<template>
  <div class="bs-widget-panel-tabs" :style="wrapperStyle">
    <div class="bs-tabs-header" :style="headerStyle">
      <div v-for="(tab, i) in tabs" :key="i" class="bs-tab-item" :style="tabStyle(i)"
        @click="activeTab = i">
        {{ tab.label }}
      </div>
    </div>
    <div class="bs-tabs-content" :style="{ flex: 1, padding: '12px', overflow: 'hidden' }">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()
const activeTab = ref(props.config.activeIndex || 0)

const tabs = computed(() => {
  try { return typeof props.config.tabs === 'string' ? JSON.parse(props.config.tabs) : (props.config.tabs || []) }
  catch { return [] }
})

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const,
  background: props.config.bgColor, border: `1px solid ${props.config.borderColor}`,
  borderRadius: '8px', overflow: 'hidden',
}))

const headerStyle = computed(() => ({
  display: 'flex', borderBottom: `1px solid ${props.config.borderColor}`,
}))

const tabStyle = (i: number) => ({
  padding: '8px 20px', fontSize: '13px', cursor: 'pointer',
  color: i === activeTab.value ? props.config.activeColor : 'rgba(255,255,255,0.5)',
  borderBottom: i === activeTab.value ? `2px solid ${props.config.activeColor}` : '2px solid transparent',
  background: i === activeTab.value ? `${props.config.activeColor}10` : 'transparent',
  transition: 'all 0.2s',
})
</script>
