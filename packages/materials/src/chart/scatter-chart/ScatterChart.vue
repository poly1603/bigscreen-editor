<template>
  <div ref="chartRef" class="bs-widget-chart bs-widget-scatter-chart" style="width:100%;height:100%;" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { getBaseChartOption, getAxisStyle } from '../../shared/echarts-options'

const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

const defaultData = {
  series: [[10, 8.04], [8, 6.95], [13, 7.58], [9, 8.81], [11, 8.33], [14, 9.96], [6, 7.24], [4, 4.26], [12, 10.84], [7, 4.82], [5, 5.68]],
}

function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  const base = getBaseChartOption()
  const axisStyle = getAxisStyle()

  return {
    ...base,
    xAxis: { type: 'value', show: c.showXAxis, ...axisStyle },
    yAxis: { type: 'value', show: c.showYAxis, ...axisStyle },
    series: [{
      type: 'scatter', symbolSize: c.symbolSize,
      data: d.series || [],
      itemStyle: { color: c.color },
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
