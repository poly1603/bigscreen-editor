<template>
  <div class="bs-widget-card-device" :style="wrapperStyle">
    <div class="bs-device-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
      <span style="font-size:14px;font-weight:600;">{{ config.name }}</span>
      <span :style="{ color: statusColor, fontSize: '12px' }">● {{ statusText }}</span>
    </div>
    <div style="font-size:11px;color:rgba(255,255,255,0.4);margin-bottom:10px;">{{ config.ip }}</div>
    <div class="bs-device-meters">
      <div v-for="m in meters" :key="m.label" class="bs-meter">
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">
          <span style="color:rgba(255,255,255,0.5);">{{ m.label }}</span>
          <span :style="{ color: m.value > 80 ? '#ff4757' : '#00d4ff' }">{{ m.value }}%</span>
        </div>
        <div style="height:4px;background:rgba(255,255,255,0.08);border-radius:2px;overflow:hidden;">
          <div :style="{ width: m.value + '%', height: '100%', background: m.value > 80 ? '#ff4757' : '#00d4ff', borderRadius: '2px', transition: 'width 0.6s' }" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const statusColors: Record<string, string> = { online: '#00ff88', offline: '#ff4757', warning: '#ffb800' }
const statusTexts: Record<string, string> = { online: '在线', offline: '离线', warning: '告警' }
const statusColor = computed(() => statusColors[props.config.status] || '#00ff88')
const statusText = computed(() => statusTexts[props.config.status] || '在线')
const meters = computed(() => [
  { label: 'CPU', value: props.config.cpu },
  { label: '内存', value: props.config.memory },
  { label: '磁盘', value: props.config.disk },
])
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', padding: '14px', background: 'var(--bs-bg-card)', border: '1px solid var(--bs-border-color)', borderRadius: '8px' }))
</script>
