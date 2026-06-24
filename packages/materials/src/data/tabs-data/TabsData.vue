<template>
  <div class="bs-widget-tabs-data" :style="wrapperStyle">
    <div class="bs-tabs-header">
      <div v-for="(tab, i) in tabs" :key="i" class="bs-tab-item" :style="tabStyle(i)" @click="activeIdx = i">
        {{ tab.label }}
      </div>
    </div>
    <div class="bs-tabs-body">
      <div class="bs-tab-value" :style="{ fontSize: `${config.fontSize}px`, color: config.activeColor, fontWeight: 'bold', fontFamily: 'var(--bs-font-number)' }">
        {{ activeTab?.data?.value ?? '--' }}
      </div>
      <div class="bs-tab-trend" :style="{ color: '#00ff88', fontSize: '14px' }">
        {{ activeTab?.data?.trend ?? '' }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const activeIdx = ref(0)
const tabs = computed(() => { try { return typeof props.config.tabs === 'string' ? JSON.parse(props.config.tabs) : (props.config.tabs || []) } catch { return [] } })
const activeTab = computed(() => tabs.value[activeIdx.value])
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const, background: 'var(--bs-bg-card)', borderRadius: '8px', border: '1px solid var(--bs-border-color)', overflow: 'hidden' }))
const tabStyle = (i: number) => ({ padding: '8px 16px', fontSize: '13px', cursor: 'pointer', color: i === activeIdx.value ? config.activeColor : 'rgba(255,255,255,0.5)', borderBottom: i === activeIdx.value ? `2px solid ${config.activeColor}` : '2px solid transparent', transition: 'all 0.2s' })
const config = computed(() => props.config).value
</script>
