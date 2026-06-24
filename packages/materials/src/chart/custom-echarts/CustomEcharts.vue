<template>
  <div ref="chartRef" class="bs-widget-chart bs-widget-custom-echarts" style="width:100%;height:100%;" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps<{ config: Record<string, any>; data?: any }>()
const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

function buildOption() {
  try {
    const opt = typeof props.config.option === 'string' ? JSON.parse(props.config.option) : (props.config.option || {})
    return opt
  } catch { return {} }
}

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value, props.config.theme || undefined)
  chart.setOption(buildOption())
}

function resize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', resize) })
onUnmounted(() => { chart?.dispose(); window.removeEventListener('resize', resize) })
watch(() => [props.config, props.data], () => { chart?.setOption(buildOption(), true) }, { deep: true })
defineExpose({ refresh: () => chart?.setOption(buildOption(), true) })
</script>
