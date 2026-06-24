<template>
  <div class="bs-widget-rank-list" :style="wrapperStyle">
    <div v-for="(item, i) in list" :key="i" class="bs-rank-item" :style="itemStyle">
      <span class="bs-rank-index" :style="indexStyle(i)">{{ medals[i] || (i + 1) }}</span>
      <span class="bs-rank-name" :style="nameStyle">{{ item.name }}</span>
      <div v-if="config.showProgress" class="bs-rank-progress" :style="trackStyle">
        <div class="bs-rank-progress-fill" :style="fillStyle(item.value)" />
      </div>
      <span class="bs-rank-value" :style="valueStyle">{{ item.value }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any>; data?: any }>()

const defaultList = [
  { name: '北京', value: 9823 }, { name: '上海', value: 8721 }, { name: '广州', value: 7654 },
  { name: '深圳', value: 6543 }, { name: '杭州', value: 5432 },
]

const list = computed(() => {
  const d = props.data?.list || defaultList
  return d.slice(0, props.config.rows || 5)
})

const medals = ['🥇', '🥈', '🥉']
const maxVal = computed(() => Math.max(...list.value.map((i: any) => i.value), 1))

const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const, gap: '4px' }))
const itemStyle = computed(() => ({
  display: 'flex', alignItems: 'center', gap: '12px', height: `${props.config.rowHeight}px`,
  padding: '0 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '4px',
}))
const indexStyle = (i: number) => ({
  width: '28px', textAlign: 'center' as const, fontSize: i < 3 ? '18px' : `${props.config.fontSize}px`,
  color: i < 3 ? '#ffb800' : 'rgba(255,255,255,0.5)',
})
const nameStyle = computed(() => ({ fontSize: `${props.config.fontSize}px`, color: 'var(--bs-text-primary, #fff)', minWidth: '60px' }))
const trackStyle = computed(() => ({ flex: 1, height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' }))
const fillStyle = (val: number) => ({
  width: `${(val / maxVal.value) * 100}%`, height: '100%', background: props.config.progressColor, borderRadius: '3px',
})
const valueStyle = computed(() => ({
  fontSize: `${props.config.fontSize}px`, color: props.config.progressColor, fontWeight: 'bold', minWidth: '50px', textAlign: 'right' as const,
  fontFamily: "var(--bs-font-number, 'DIN Alternate Bold', sans-serif)",
}))
</script>
