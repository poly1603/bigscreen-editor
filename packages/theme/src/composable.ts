import { ref, computed, watch } from 'vue'
import type { ThemePreset } from '@bigscreen/core'
import { themePresets } from './presets'
import { applyTheme, generateThemeCSS, getChartPalette } from './generator'

const currentThemeId = ref('tech-blue')

export function useTheme() {
  const currentTheme = computed<ThemePreset>(() =>
    themePresets.find(t => t.id === currentThemeId.value) ?? themePresets[0]
  )

  const chartPalette = computed(() => getChartPalette(currentTheme.value))
  const cssVariables = computed(() => generateThemeCSS(currentTheme.value))

  function setTheme(id: string): void {
    const theme = themePresets.find(t => t.id === id)
    if (theme) {
      currentThemeId.value = id
      applyTheme(theme)
    }
  }

  function getAllThemes(): ThemePreset[] {
    return themePresets
  }

  // auto-apply on first use
  watch(currentTheme, (theme) => applyTheme(theme), { immediate: true })

  return { currentTheme, currentThemeId, chartPalette, cssVariables, setTheme, getAllThemes }
}
