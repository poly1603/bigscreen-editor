<template>
  <div class="bs-widget-stat-card" :style="wrapperStyle">
    <div class="bs-stat-icon" v-if="config.icon">{{ config.icon }}</div>
    <div class="bs-stat-content" :style="contentStyle">
      <div class="bs-stat-title" :style="{ color: config.titleColor, fontSize: '14px' }">{{ config.title }}</div>
      <div class="bs-stat-value-row">
        <span v-if="config.prefix" class="bs-stat-prefix">{{ config.prefix }}</span>
        <span class="bs-stat-value" :style="valueStyle">{{ formattedValue }}</span>
        <span v-if="config.suffix" class="bs-stat-suffix">{{ config.suffix }}</span>
      </div>
      <div class="bs-stat-trend" :style="trendStyle">
        <span>{{ config.trend === 'up' ? '↑' : config.trend === 'down' ? '↓' : '→' }}</span>
        <span>{{ config.trendValue }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any>; data?: any }>()

const val = computed(() => {
  const v = props.data?.value ?? props.config.value ?? 0
  return Number(v) || 0
})

const formattedValue = computed(() => {
  const n = val.value.toFixed(props.config.decimals || 0)
  return n.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
})

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', flexDirection: props.config.layout === 'horizontal' ? 'row' : 'column',
  alignItems: 'center', justifyContent: 'center', gap: '12px',
  background: 'var(--bs-bg-card, rgba(10,35,66,0.75))', borderRadius: '8px', padding: '16px',
  border: '1px solid var(--bs-border-color, rgba(0,212,255,0.2))',
}))

const contentStyle = computed(() => ({
  display: 'flex', flexDirection: 'column', alignItems: props.config.layout === 'horizontal' ? 'flex-start' : 'center',
  gap: '8px',
}))

const valueStyle = computed(() => ({
  fontSize: `${props.config.valueFontSize}px`, color: props.config.valueColor,
  fontFamily: "var(--bs-font-number, 'DIN Alternate Bold', sans-serif)", fontWeight: 'bold',
}))

const trendColor = computed(() =>
  props.config.trend === 'up' ? '#00ff88' : props.config.trend === 'down' ? '#ff4757' : '#ffb800'
)
const trendStyle = computed(() => ({
  color: trendColor.value, fontSize: '13px', display: 'flex', gap: '4px',
}))
</script>
