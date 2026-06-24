<template>
  <div ref="chartRef" style="width:100%;height:100%;" />
</template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null
const defaultData = { hours: Array.from({length: 24}, (_, i) => `${i}:00`), days: ['周一','周二','周三','周四','周五','周六','周日'], data: [[0,0,5],[0,1,1],[0,2,0],[1,0,1],[1,1,2],[2,0,3],[3,0,4],[4,0,5],[5,0,3],[6,0,2]] }
function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  return {
    tooltip: { position: 'top' },
    xAxis: { type: 'category', data: d.hours || [], splitArea: { show: true }, axisLabel: { color: 'rgba(255,255,255,0.5)' } },
    yAxis: { type: 'category', data: d.days || [], axisLabel: { color: 'rgba(255,255,255,0.5)' } },
    visualMap: { min: 0, max: 10, calculable: true, orient: 'horizontal', left: 'center', bottom: '0%', inRange: { color: [c.colorMin, c.colorMax] }, textStyle: { color: 'rgba(255,255,255,0.7)' } },
    series: [{ type: 'heatmap', data: d.data || [], label: { show: c.showLabel, color: '#fff' }, emphasis: { itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.5)' } } }],
  }
}
function initChart() { if (!chartRef.value) return; chart = echarts.init(chartRef.value); chart.setOption(buildOption()) }
function resize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', resize) })
onUnmounted(() => { chart?.dispose(); window.removeEventListener('resize', resize) })
watch(() => [props.config, props.data], () => { chart?.setOption(buildOption(), true) }, { deep: true })
</script>
