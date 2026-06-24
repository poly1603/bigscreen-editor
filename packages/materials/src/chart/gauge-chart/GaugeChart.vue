<template>
  <div ref="chartRef" class="bs-widget-chart bs-widget-gauge-chart" style="width:100%;height:100%;" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

function buildOption() {
  const c = props.config
  const val = props.data?.value ?? c.value ?? 75
  return {
    series: [{
      type: 'gauge',
      min: c.min, max: c.max,
      progress: { show: true, width: c.ringWidth, itemStyle: { color: c.color } },
      axisLine: { lineStyle: { width: c.ringWidth, color: [[1, 'rgba(255,255,255,0.1)']] } },
      axisTick: { show: c.showSplitLine, lineStyle: { color: 'rgba(255,255,255,0.3)' } },
      splitLine: { show: c.showSplitLine, length: 10, lineStyle: { color: 'rgba(255,255,255,0.3)' } },
      axisLabel: { show: false },
      pointer: { show: false },
      title: { show: true, offsetCenter: [0, '70%'], color: 'rgba(255,255,255,0.7)', fontSize: 14 },
      detail: {
        valueAnimation: true, fontSize: c.fontSize, color: c.color,
        offsetCenter: [0, '0%'], formatter: `{value}${c.unit}`,
      },
      data: [{ value: val, name: c.title }],
    }],
  }
}

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  chart.setOption(buildOption())
}

function resize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', resize) })
onUnmounted(() => { chart?.dispose(); window.removeEventListener('resize', resize) })
watch(() => [props.config, props.data], () => { chart?.setOption(buildOption(), true) }, { deep: true })
defineExpose({ refresh: () => chart?.setOption(buildOption(), true) })
</script>
