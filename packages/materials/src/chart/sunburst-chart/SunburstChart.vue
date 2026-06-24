<template><div ref="chartRef" style="width:100%;height:100%;" /></template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { getBaseChartOption } from '../../shared/echarts-options'
const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null
const defaultData = { series: [{ name: '根', children: [{ name: 'A', value: 10, children: [{ name: 'A1', value: 4 }, { name: 'A2', value: 6 }] }, { name: 'B', value: 20 }, { name: 'C', value: 15 }] }] }
function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  return { ...getBaseChartOption(), series: [{ type: 'sunburst', data: d.series || [], radius: [0, `${c.radius}%`], label: { show: c.showLabel, color: '#fff', fontSize: 11 } }] }
}
function initChart() { if (!chartRef.value) return; chart = echarts.init(chartRef.value); chart.setOption(buildOption()) }
function resize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', resize) })
onUnmounted(() => { chart?.dispose(); window.removeEventListener('resize', resize) })
watch(() => [props.config, props.data], () => { chart?.setOption(buildOption(), true) }, { deep: true })
</script>
