<template><div ref="chartRef" style="width:100%;height:100%;" /></template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { getBaseChartOption } from '../../shared/echarts-options'
const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null
const defaultData = {
  nodes: [{ name: '访问' }, { name: '注册' }, { name: '下单' }, { name: '支付' }, { name: '流失' }],
  links: [{ source: '访问', target: '注册', value: 500 }, { source: '访问', target: '流失', value: 200 }, { source: '注册', target: '下单', value: 300 }, { source: '注册', target: '流失', value: 100 }, { source: '下单', target: '支付', value: 250 }, { source: '下单', target: '流失', value: 50 }],
}
function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  return { ...getBaseChartOption(), series: [{ type: 'sankey', orient: c.orient, nodeWidth: c.nodeWidth, nodeGap: c.nodeGap, data: d.nodes || [], links: d.links || [], lineStyle: { color: 'gradient' }, label: { color: '#fff' } }] }
}
function initChart() { if (!chartRef.value) return; chart = echarts.init(chartRef.value); chart.setOption(buildOption()) }
function resize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', resize) })
onUnmounted(() => { chart?.dispose(); window.removeEventListener('resize', resize) })
watch(() => [props.config, props.data], () => { chart?.setOption(buildOption(), true) }, { deep: true })
</script>
