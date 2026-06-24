import type { ThemePreset } from '@bigscreen/core'

export function mapThemeToChartColors(theme?: ThemePreset) {
  return theme?.colors.chartPalette ?? ['#00d4ff', '#00ff88', '#ffb800', '#ff4757', '#a855f7', '#06b6d4']
}

export function mapThemeToTextStyle(theme?: ThemePreset) {
  return {
    color: theme?.colors.textPrimary ?? '#ffffff',
    fontFamily: theme?.fonts?.family ?? 'sans-serif',
  }
}
