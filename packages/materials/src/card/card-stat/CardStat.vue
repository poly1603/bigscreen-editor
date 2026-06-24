<template>
  <div class="bs-widget-card-stat" :style="wrapperStyle">
    <div class="bs-card-icon" :style="iconWrapperStyle">
      <span>{{ config.icon }}</span>
    </div>
    <div class="bs-card-content" :style="contentStyle">
      <div class="bs-card-title" :style="{ color: 'var(--bs-text-secondary, rgba(255,255,255,0.7))', fontSize: '13px' }">{{ config.title }}</div>
      <div class="bs-card-value" :style="valueStyle">{{ config.value }}</div>
      <div class="bs-card-desc" :style="{ color: config.color, fontSize: '12px' }">{{ config.desc }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()
const isH = computed(() => props.config.layout === 'horizontal')

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', flexDirection: isH.value ? 'row' : 'column',
  alignItems: 'center', gap: '16px', padding: '16px',
  background: 'var(--bs-bg-card, rgba(10,35,66,0.75))',
  border: '1px solid var(--bs-border-color, rgba(0,212,255,0.2))',
  borderRadius: '8px',
}))

const iconWrapperStyle = computed(() => ({
  width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center',
  background: props.config.iconBg, borderRadius: '12px', fontSize: '24px', flexShrink: 0,
}))

const contentStyle = computed(() => ({
  display: 'flex', flexDirection: 'column', gap: '4px',
  alignItems: isH.value ? 'flex-start' : 'center',
}))

const valueStyle = computed(() => ({
  fontSize: '28px', color: props.config.color, fontWeight: 'bold',
  fontFamily: "var(--bs-font-number, 'DIN Alternate Bold', sans-serif)",
}))
</script>
