<template>
  <div class="bs-widget-card-alert" :style="wrapperStyle">
    <div class="bs-alert-icon" :style="iconStyle">{{ levelIcon }}</div>
    <div class="bs-alert-content">
      <div class="bs-alert-title" :style="{ color: 'var(--bs-text-primary, #fff)', fontSize: '14px', fontWeight: '600' }">{{ config.title }}</div>
      <div class="bs-alert-desc" :style="{ color: 'var(--bs-text-secondary, rgba(255,255,255,0.7))', fontSize: '12px', marginTop: '4px' }">{{ config.desc }}</div>
    </div>
    <div class="bs-alert-meta" style="text-align:right;">
      <div :style="{ color: levelColor, fontSize: '11px', fontWeight: '600' }">{{ levelText }}</div>
      <div style="color:rgba(255,255,255,0.4);font-size:11px;margin-top:2px;">{{ config.time }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const levelColors: Record<string, string> = { critical: '#ff4757', warning: '#ffb800', info: '#00d4ff' }
const levelIcons: Record<string, string> = { critical: '🔴', warning: '🟡', info: '🔵' }
const levelTexts: Record<string, string> = { critical: '紧急', warning: '警告', info: '提示' }

const levelColor = computed(() => levelColors[props.config.level] || '#ffb800')
const levelIcon = computed(() => levelIcons[props.config.level] || '🟡')
const levelText = computed(() => levelTexts[props.config.level] || '警告')

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: '12px',
  padding: '12px 16px', background: 'var(--bs-bg-card, rgba(10,35,66,0.75))',
  border: `1px solid ${levelColor.value}33`, borderLeft: `3px solid ${levelColor.value}`,
  borderRadius: '8px',
}))

const iconStyle = computed(() => ({
  width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
  background: `${levelColor.value}15`, borderRadius: '10px', fontSize: '20px', flexShrink: 0,
}))
</script>
