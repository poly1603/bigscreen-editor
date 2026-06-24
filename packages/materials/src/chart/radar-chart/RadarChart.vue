<template>
  <div ref="chartRef" class="bs-widget-chart bs-widget-radar-chart" style="width:100%;height:100%;" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { getBaseChartOption } from '../../shared/echarts-options'

const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

const defaultData = { series: [80, 90, 70, 85, 95] }
const defaultIndicators = [
  { name: '销售', max: 100 }, { name: '管理', max: 100 }, { name: '技术', max: 100 },
  { name: '客服', max: 100 }, { name: '研发', max: 100 },
]

function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  const base = getBaseChartOption()
  const indicators = c.indicators || defaultIndicators

  return {
    ...base,
    radar: {
      indicator: indicators, shape: c.shape,
      splitLine: { show: c.showSplitLine, lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.15)' } },
      axisName: { color: 'rgba(255,255,255,0.7)' },
    },
    series: [{
      type: 'radar',
      data: [{ value: d.series || [], name: '数据' }],
      lineStyle: { color: c.color, width: 2 },
      itemStyle: { color: c.color },
      areaStyle: { color: c.color, opacity: c.fillOpacity },
    }],
  }
}

function initChart() { if (!chartRef.value) return; chart = echarts.init(chartRef.value); chart.setOption(buildOption()) }
function resize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', resize) })
onUnmounted(() => { chart?.dispose(); window.removeEventListener('resize', resize) })
watch(() => [props.config, props.data], () => { chart?.setOption(buildOption(), true) }, { deep: true })
defineExpose({ refresh: () => chart?.setOption(buildOption(), true) })
</script>
