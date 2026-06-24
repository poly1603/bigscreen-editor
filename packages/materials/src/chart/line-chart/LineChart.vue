<template>
  <div ref="chartRef" class="bs-widget-chart bs-widget-line-chart" style="width:100%;height:100%;" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { getBaseChartOption, getAxisStyle } from '../../shared/echarts-options'

const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

const defaultData = {
  xAxis: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  series: [820, 932, 901, 1234, 1290, 1330, 1520],
}

function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  const base = getBaseChartOption()
  const axisStyle = getAxisStyle()

  const areaStyle = c.areaStyle ? {
    color: c.showAreaGradient
      ? new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: c.color },
          { offset: 1, color: 'rgba(0,212,255,0.05)' },
        ])
      : c.color + '33',
  } : undefined

  return {
    ...base,
    xAxis: { type: 'category', data: d.xAxis || [], show: c.showXAxis, ...axisStyle },
    yAxis: { type: 'value', show: c.showYAxis, ...axisStyle },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    series: [{
      type: 'line', data: d.series || [],
      smooth: c.smooth, lineStyle: { width: c.lineWidth, color: c.color },
      itemStyle: { color: c.color },
      showSymbol: c.showSymbol, symbolSize: 6,
      areaStyle,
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
