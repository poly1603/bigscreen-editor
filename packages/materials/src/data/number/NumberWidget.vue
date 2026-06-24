<template>
  <div class="bs-widget-number" :style="wrapperStyle">
    <span v-if="config.prefix" class="bs-number-prefix" :style="prefixStyle">{{ config.prefix }}</span>
    <span class="bs-number-value" :style="valueStyle">{{ displayValue }}</span>
    <span v-if="config.suffix" class="bs-number-suffix" :style="suffixStyle">{{ config.suffix }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'

const props = defineProps<{ config: Record<string, any>; data?: any }>()
const displayValue = ref('0')

const targetValue = computed(() => {
  const v = props.data?.value ?? props.config.value ?? 0
  return Number(v) || 0
})

function formatNum(n: number): string {
  const fixed = n.toFixed(props.config.decimals)
  if (props.config.separator) {
    const parts = fixed.split('.')
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    return parts.join('.')
  }
  return fixed
}

function animateValue(target: number) {
  if (!props.config.animate) { displayValue.value = formatNum(target); return }
  const duration = props.config.duration || 2000
  const start = parseFloat(displayValue.value.replace(/,/g, '')) || 0
  const startTime = performance.now()

  function step(now: number) {
    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    displayValue.value = formatNum(start + (target - start) * eased)
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

onMounted(() => animateValue(targetValue.value))
watch(targetValue, (v) => animateValue(v))

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
}))
const valueStyle = computed(() => ({
  fontSize: `${props.config.fontSize}px`, color: props.config.color,
  fontFamily: "var(--bs-font-number, 'DIN Alternate Bold', sans-serif)",
  fontWeight: 'bold',
}))
const prefixStyle = computed(() => ({ fontSize: `${props.config.fontSize * 0.4}px`, color: props.config.color, opacity: 0.7 }))
const suffixStyle = computed(() => ({ fontSize: `${props.config.fontSize * 0.4}px`, color: props.config.color, opacity: 0.7 }))
</script>
