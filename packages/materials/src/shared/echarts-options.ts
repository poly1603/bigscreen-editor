import type { ThemePreset } from '@bigscreen/core'

export function getBaseChartOption(theme?: ThemePreset) {
  const palette = theme?.colors.chartPalette ?? ['#00d4ff', '#00ff88', '#ffb800', '#ff4757', '#a855f7', '#06b6d4']
  return {
    color: palette,
    textStyle: { color: 'rgba(255,255,255,0.7)', fontFamily: theme?.fonts?.family ?? 'sans-serif' },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    tooltip: { trigger: 'axis' as const },
    legend: { textStyle: { color: 'rgba(255,255,255,0.7)' } },
  }
}

export function getAxisStyle() {
  return {
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
    axisTick: { show: false },
    axisLabel: { color: 'rgba(255,255,255,0.5)' },
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.08)' } },
  }
}
