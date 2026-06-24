import type { BigscreenProject } from '@bigscreen/core'
import { gridToCSS } from '@bigscreen/canvas'

export function generateExportHTML(project: BigscreenProject): string {
  const canvas = project.canvas
  const page = project.pages[0]
  if (!page) return ''

  const widgets = page.widgets.filter(w => w.visible)

  const { containerCSS, widgetCSS } = gridToCSS(
    widgets.map(w => ({ id: w.id, ...w.grid })),
    { columns: canvas.columns, gap: 0 },
    canvas.width,
    canvas.height,
    canvas.fitMode === 'vw' ? 'vw' : 'px',
  )

  const widgetStyles = widgets.map(w => {
    const gridStyle = widgetCSS.get(w.id) || ''
    const customStyle = buildWidgetInlineStyle(w.style)
    return `.widget-${w.id} { ${gridStyle} ${customStyle} }`
  }).join('\n    ')

  const widgetHTMLs = widgets.map(w =>
    `    <div class="widget widget-${w.id}" data-widget-id="${w.id}"></div>`
  ).join('\n')

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${project.meta.name}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; overflow: hidden; background: ${canvas.backgroundColor}; font-family: ${canvas.fontFamily}; }
    .grid-container {
      ${containerCSS}
    }
    ${widgetStyles}
  </style>
</head>
<body>
  <div class="grid-container">
${widgetHTMLs}
  </div>
</body>
</html>`
}

function buildWidgetInlineStyle(style: Record<string, any>): string {
  const parts: string[] = []
  if (style.opacity !== undefined) parts.push(`opacity: ${style.opacity}`)
  if (style.zIndex !== undefined) parts.push(`z-index: ${style.zIndex}`)
  if (style.borderRadius) parts.push(`border-radius: ${style.borderRadius}px`)
  if (style.backgroundColor) parts.push(`background-color: ${style.backgroundColor}`)
  if (style.border) parts.push(`border: ${style.border}`)
  if (style.boxShadow) parts.push(`box-shadow: ${style.boxShadow}`)
  if (style.padding) parts.push(`padding: ${style.padding.map((p: number) => p + 'px').join(' ')}`)
  if (style.overflow) parts.push(`overflow: ${style.overflow}`)
  return parts.join('; ')
}
