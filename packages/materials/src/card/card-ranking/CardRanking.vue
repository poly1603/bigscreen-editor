<template>
  <div class="bs-widget-card-ranking" :style="wrapperStyle">
    <div class="bs-rank-badge" :style="badgeStyle">{{ medal }}</div>
    <div class="bs-rank-info">
      <div class="bs-rank-name" :style="{ color: 'var(--bs-text-primary, #fff)', fontSize: '15px', fontWeight: '600' }">{{ config.name }}</div>
      <div class="bs-rank-bar" :style="trackStyle">
        <div class="bs-rank-bar-fill" :style="fillStyle" />
      </div>
    </div>
    <div class="bs-rank-value" :style="valueStyle">{{ config.value }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()
const medal = computed(() => {
  const r = props.config.rank
  if (r === 1) return '🥇'
  if (r === 2) return '🥈'
  if (r === 3) return '🥉'
  return r
})

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: '12px',
  padding: '8px 16px', background: 'var(--bs-bg-card, rgba(10,35,66,0.75))',
  border: '1px solid var(--bs-border-color, rgba(0,212,255,0.2))', borderRadius: '8px',
}))

const badgeStyle = computed(() => ({
  width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: props.config.rank <= 3 ? '20px' : '14px', fontWeight: 'bold',
  color: props.config.rank <= 3 ? '#ffb800' : 'rgba(255,255,255,0.5)',
  background: 'rgba(255,255,255,0.05)', borderRadius: '8px', flexShrink: 0,
}))

const trackStyle = computed(() => ({
  width: '100%', height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden', marginTop: '6px',
}))

const fillStyle = computed(() => ({
  width: `${props.config.progress}%`, height: '100%', background: props.config.color, borderRadius: '3px',
}))

const valueStyle = computed(() => ({
  fontSize: '20px', color: props.config.color, fontWeight: 'bold', flexShrink: 0,
  fontFamily: "var(--bs-font-number, 'DIN Alternate Bold', sans-serif)",
}))
</script>
