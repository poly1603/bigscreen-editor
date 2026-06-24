<template>
  <div class="bs-widget-card-person" :style="wrapperStyle">
    <div class="bs-person-avatar" :style="avatarStyle">{{ config.avatar }}</div>
    <div class="bs-person-info">
      <div style="font-size:15px;font-weight:600;">{{ config.name }}</div>
      <div style="font-size:12px;color:rgba(255,255,255,0.5);">{{ config.role }} · {{ config.department }}</div>
      <div :style="{ color: statusColor, fontSize: '11px', marginTop: '4px' }">● {{ statusText }}</div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const statusColors: Record<string, string> = { online: '#00ff88', busy: '#ffb800', offline: '#ff4757' }
const statusTexts: Record<string, string> = { online: '在线', busy: '忙碌', offline: '离线' }
const statusColor = computed(() => statusColors[props.config.status] || '#00ff88')
const statusText = computed(() => statusTexts[props.config.status] || '在线')
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', gap: '12px', padding: '14px', background: 'var(--bs-bg-card)', border: '1px solid var(--bs-border-color)', borderRadius: '8px', alignItems: 'center' }))
const avatarStyle = computed(() => ({ width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${props.config.color}20`, borderRadius: '50%', fontSize: '22px', flexShrink: 0 }))
</script>
