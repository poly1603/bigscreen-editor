<template><div ref="chartRef" style="width:100%;height:100%;" /></template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { getBaseChartOption } from '../../shared/echarts-options'
const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null
const defaultData = { series: [{ name: '根', value: 100, children: [{ name: 'A', value: 40 }, { name: 'B', value: 30 }, { name: 'C', value: 20 }, { name: 'D', value: 10 }] }] }
function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  return { ...getBaseChartOption(), series: [{ type: 'treemap', data: d.series || [], label: { show: c.showLabel, color: '#fff' }, itemStyle: { borderColor: '#0a0e27', borderWidth: c.borderWidth } }] }
}
function initChart() { if (!chartRef.value) return; chart = echarts.init(chartRef.value); chart.setOption(buildOption()) }
function resize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', resize) })
onUnmounted(() => { chart?.dispose(); window.removeEventListener('resize', resize) })
watch(() => [props.config, props.data], () => { chart?.setOption(buildOption(), true) }, { deep: true })
</script>
