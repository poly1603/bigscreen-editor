<template>
  <div ref="chartRef" class="bs-widget-chart bs-widget-bar-chart" style="width:100%;height:100%;" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import * as echarts from 'echarts'
import { getBaseChartOption, getAxisStyle } from '../../shared/echarts-options'

const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

const defaultData = {
  xAxis: ['一月', '二月', '三月', '四月', '五月', '六月'],
  series: [120, 200, 150, 80, 270, 190],
  seriesName: '数据',
}

function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  const base = getBaseChartOption()
  const axisStyle = getAxisStyle()

  const isH = c.direction === 'horizontal'
  const barColor = new echarts.graphic.LinearGradient(
    isH ? 0 : 0, isH ? 0 : 1, isH ? 1 : 0, isH ? 0 : 0,
    [
      { offset: 0, color: c.colorEnd || 'rgba(0,212,255,0.2)' },
      { offset: 1, color: c.color || '#00d4ff' },
    ]
  )

  return {
    ...base,
    tooltip: c.showTooltip ? { trigger: 'axis' } : undefined,
    xAxis: isH
      ? { type: 'value', show: c.showXAxis, ...axisStyle }
      : { type: 'category', data: d.xAxis || [], show: c.showXAxis, ...axisStyle },
    yAxis: isH
      ? { type: 'category', data: d.xAxis || [], show: c.showYAxis, ...axisStyle }
      : { type: 'value', show: c.showYAxis, ...axisStyle },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    series: [{
      name: d.seriesName || '',
      type: 'bar',
      data: d.series || [],
      barWidth: c.barWidth,
      itemStyle: {
        color: barColor,
        borderRadius: c.roundBar ? [4, 4, 0, 0] : 0,
      },
      label: c.showLabel ? {
        show: true, position: 'top', fontSize: c.labelFontSize, color: '#fff',
      } : undefined,
      stack: c.stack ? 'total' : undefined,
    }],
  }
}

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  chart.setOption(buildOption())
}

function resize() { chart?.resize() }

onMounted(() => {
  initChart()
  window.addEventListener('resize', resize)
})

onUnmounted(() => {
  chart?.dispose()
  window.removeEventListener('resize', resize)
})

watch(() => [props.config, props.data], () => {
  chart?.setOption(buildOption(), true)
}, { deep: true })

defineExpose({ getDataSnapshot: () => props.data || defaultData, refresh: () => chart?.setOption(buildOption(), true) })
</script>
