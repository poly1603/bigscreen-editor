<template>
  <div ref="chartRef" class="bs-widget-chart bs-widget-pie-chart" style="width:100%;height:100%;" />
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
    { name: '直接访问', value: 335 },
    { name: '邮件营销', value: 310 },
    { name: '联盟广告', value: 234 },
    { name: '视频广告', value: 135 },
    { name: '搜索引擎', value: 1480 },
  ],
}

function buildOption() {
  const d = props.data || defaultData
  const c = props.config
  const base = getBaseChartOption()

  const isRing = c.variant === 'ring'
  const isRose = c.variant === 'rose'

  return {
    ...base,
    legend: c.showLegend ? { bottom: 10, textStyle: { color: 'rgba(255,255,255,0.7)' } } : undefined,
    series: [{
      type: 'pie',
      radius: isRing ? [`${c.innerRadius}%`, `${c.radius}%`] : `${c.radius}%`,
      roseType: isRose ? 'area' : undefined,
      startAngle: c.startAngle,
      data: d.series || [],
      label: c.showLabel ? {
        show: true, position: c.labelPosition,
        color: 'rgba(255,255,255,0.7)', fontSize: 12,
      } : undefined,
      itemStyle: { borderColor: 'rgba(10,14,39,0.8)', borderWidth: 2 },
      emphasis: { itemStyle: { shadowBlur: 20, shadowColor: 'rgba(0,0,0,0.5)' } },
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
