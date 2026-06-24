<template>
  <div class="bs-widget-card-mini-chart" :style="wrapperStyle">
    <div class="bs-mc-header" style="display:flex;justify-content:space-between;align-items:flex-start;">
      <div>
        <div style="font-size:12px;color:rgba(255,255,255,0.5);">{{ config.title }}</div>
        <div :style="{ fontSize: '24px', fontWeight: 'bold', color: config.color, fontFamily: 'var(--bs-font-number)' }">{{ config.value }}</div>
      </div>
      <div :style="{ color: config.trend === 'up' ? '#00ff88' : '#ff4757', fontSize: '12px' }">
        {{ config.trend === 'up' ? '↑' : '↓' }} {{ config.trendValue }}
      </div>
    </div>
    <div class="bs-mc-chart" style="flex:1;margin-top:8px;">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" style="width:100%;height:100%;">
        <path v-if="config.chartType === 'line'" :d="linePath" fill="none" :stroke="config.color" stroke-width="1.5" />
        <path v-if="config.chartType === 'line'" :d="areaPath" :fill="config.color + '20'" />
        <rect v-if="config.chartType === 'bar'" v-for="(v, i) in chartData" :key="i"
          :x="i * (100 / chartData.length)" :y="40 - (v / maxVal) * 38"
          :width="100 / chartData.length - 1" :height="(v / maxVal) * 38"
          :fill="config.color" rx="1" />
      </svg>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const chartData = computed(() => { try { return typeof props.config.chartData === 'string' ? JSON.parse(props.config.chartData) : (props.config.chartData || []) } catch { return [] } })
const maxVal = computed(() => Math.max(...chartData.value, 1))
const linePath = computed(() => chartData.value.map((v: number, i: number) => `${i === 0 ? 'M' : 'L'} ${i * (100 / (chartData.value.length - 1))} ${40 - (v / maxVal.value) * 38}`).join(' '))
const areaPath = computed(() => linePath.value + ` L 100 40 L 0 40 Z`)
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const, padding: '14px', background: 'var(--bs-bg-card)', border: '1px solid var(--bs-border-color)', borderRadius: '8px' }))
</script>
