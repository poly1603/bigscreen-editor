<template>
  <div ref="chartRef" class="bs-widget-chart bs-widget-funnel-chart" style="width:100%;height:100%;" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { getBaseChartOption } from '../../shared/echarts-options'

const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

const defaultData = {
  series: [
    { name: '展示', value: 100 }, { name: '点击', value: 80 }, { name: '访问', value: 60 },
    { name: '咨询', value: 40 }, { name: '订单', value: 20 },
  ],
}

function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  const base = getBaseChartOption()
  return {
    ...base,
    series: [{
      type: 'funnel', left: '10%', top: 10, bottom: 10, width: '80%',
      sort: c.sort, gap: c.gap, orient: c.orient,
      label: c.showLabel ? { show: true, position: 'inside', color: '#fff' } : undefined,
      data: d.series || [],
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
