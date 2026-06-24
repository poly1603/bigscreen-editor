<template>
  <div class="bs-widget-card-weather" :style="wrapperStyle">
    <div class="bs-weather-icon">{{ weatherIcon }}</div>
    <div class="bs-weather-temp" style="font-size:36px;font-weight:bold;font-family:var(--bs-font-number);">{{ config.temp }}°</div>
    <div class="bs-weather-city" style="font-size:14px;color:rgba(255,255,255,0.7);">{{ config.city }}</div>
    <div class="bs-weather-info" style="display:flex;gap:16px;margin-top:8px;font-size:12px;color:rgba(255,255,255,0.5);">
      <span>💧 {{ config.humidity }}%</span>
      <span>🌬 {{ config.wind }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const weatherIcons: Record<string, string> = { sunny: '☀️', cloudy: '⛅', rainy: '🌧️', snowy: '❄️' }
const weatherIcon = computed(() => weatherIcons[props.config.weather] || '☀️')
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center', gap: '4px', padding: '16px', background: 'var(--bs-bg-card)', border: '1px solid var(--bs-border-color)', borderRadius: '12px' }))
</script>
