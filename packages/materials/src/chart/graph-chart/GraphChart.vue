<template><div ref="chartRef" style="width:100%;height:100%;" /></template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { getBaseChartOption } from '../../shared/echarts-options'
const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null
const defaultData = {
  nodes: [{ name: '中心' }, { name: '节点A' }, { name: '节点B' }, { name: '节点C' }, { name: '节点D' }],
  links: [{ source: '中心', target: '节点A' }, { source: '中心', target: '节点B' }, { source: '中心', target: '节点C' }, { source: '节点A', target: '节点D' }],
}
function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  return {
    ...getBaseChartOption(),
    series: [{
      type: 'graph', layout: c.layout, roam: true, symbolSize: c.symbolSize,
      data: (d.nodes || []).map((n: any) => ({ ...n, itemStyle: { color: c.color } })),
      links: d.links || [],
      label: { show: c.showLabel, color: '#fff', fontSize: 11 },
      force: c.layout === 'force' ? { repulsion: c.repulsion } : undefined,
      lineStyle: { color: 'source', curveness: 0.3 },
    }],
  }
}
function initChart() { if (!chartRef.value) return; chart = echarts.init(chartRef.value); chart.setOption(buildOption()) }
function resize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', resize) })
onUnmounted(() => { chart?.dispose(); window.removeEventListener('resize', resize) })
watch(() => [props.config, props.data], () => { chart?.setOption(buildOption(), true) }, { deep: true })
</script>
