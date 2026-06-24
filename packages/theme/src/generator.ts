import type { ThemePreset } from '@bigscreen/core'

export function generateThemeCSS(theme: ThemePreset): string {
  const c = theme.colors
  return `:root {
  --bs-primary: ${c.primary};
  --bs-primary-light: ${c.primaryLight};
  --bs-primary-dark: ${c.primaryDark};
  --bs-primary-alpha: ${c.primaryAlpha};
  --bs-success: ${c.success};
  --bs-warning: ${c.warning};
  --bs-danger: ${c.danger};
  --bs-info: ${c.info};
  --bs-bg-page: ${c.bgPage};
  --bs-bg-panel: ${c.bgPanel};
  --bs-bg-card: ${c.bgCard};
  --bs-bg-hover: ${c.bgHover};
  --bs-text-primary: ${c.textPrimary};
  --bs-text-secondary: ${c.textSecondary};
  --bs-text-tertiary: ${c.textTertiary};
  --bs-text-accent: ${c.textAccent};
  --bs-border-color: ${c.borderColor};
  --bs-chart-1: ${c.chartPalette[0]};
  --bs-chart-2: ${c.chartPalette[1]};
  --bs-chart-3: ${c.chartPalette[2]};
  --bs-chart-4: ${c.chartPalette[3]};
  --bs-chart-5: ${c.chartPalette[4]};
  --bs-chart-6: ${c.chartPalette[5]};
  --bs-chart-7: ${c.chartPalette[6]};
  --bs-chart-8: ${c.chartPalette[7]};
  --bs-font-family: ${theme.fonts?.family ?? "'HarmonyOS Sans SC', 'Microsoft YaHei', sans-serif"};
  --bs-font-number: ${theme.fonts?.numberFamily ?? "'DIN Alternate Bold', sans-serif"};
}`
}

export function applyTheme(theme: ThemePreset): void {
  let styleEl = document.getElementById('bigscreen-theme')
  if (!styleEl) {
    styleEl = document.createElement('style')
    styleEl.id = 'bigscreen-theme'
    document.head.appendChild(styleEl)
  }
  styleEl.textContent = generateThemeCSS(theme)
}

export function getChartPalette(theme: ThemePreset): string[] {
  return theme.colors.chartPalette
}
