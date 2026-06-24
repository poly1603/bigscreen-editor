export { themePresets } from './presets'
export { generateThemeCSS, applyTheme, getChartPalette } from './generator'
export { useTheme } from './composable'

import type { App } from 'vue'
import { themePresets } from './presets'
import { applyTheme } from './generator'

export function registerAllThemes(): void {
  // Apply default theme
  applyTheme(themePresets[0])
}

export const ThemePlugin = {
  install(_app: App) {
    registerAllThemes()
  },
}
