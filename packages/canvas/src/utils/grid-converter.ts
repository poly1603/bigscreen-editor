interface GridWidget {
  id: string
  x: number
  y: number
  w: number
  h: number
}

interface GridLayout {
  columns: number
  gap: number
}

interface GridCSSResult {
  containerCSS: string
  widgetCSS: Map<string, string>
  containerHTML: string
}

export function gridToCSS(
  widgets: GridWidget[],
  layout: GridLayout,
  canvasWidth: number,
  canvasHeight: number,
  fitMode: 'px' | 'vw' | 'vh' | 'scale' = 'px'
): GridCSSResult {
  const maxRow = widgets.reduce((max, w) => Math.max(max, w.y + w.h), 0)
  const widthExpr = fitMode === 'vw' ? '100vw' : fitMode === 'vh' ? '100vw' : `${canvasWidth}px`
  const heightExpr = fitMode === 'vh' ? '100vh' : fitMode === 'vw' ? `${canvasHeight / canvasWidth * 100}vw` : `${canvasHeight}px`

  const containerCSS = `display: grid;
  grid-template-columns: repeat(${layout.columns}, 1fr);
  grid-template-rows: repeat(${maxRow}, 1fr);
  width: ${widthExpr};
  height: ${heightExpr};
  gap: ${layout.gap}px;
  overflow: hidden;
  position: relative;`

  const widgetCSSMap = new Map<string, string>()
  const htmlParts: string[] = []

  for (const w of widgets) {
    const css = `grid-column: ${w.x + 1} / ${w.x + w.w + 1};
  grid-row: ${w.y + 1} / ${w.y + w.h + 1};
  min-width: 0;
  min-height: 0;
  overflow: hidden;`
    widgetCSSMap.set(w.id, css)
    htmlParts.push(`  <div class="widget widget-${w.id}" data-widget-id="${w.id}"></div>`)
  }

  const containerHTML = `<div class="grid-container">\n${htmlParts.join('\n')}\n</div>`

  return { containerCSS, widgetCSS: widgetCSSMap, containerHTML }
}

export function pxToVw(px: number, baseWidth: number): string {
  return `${(px / baseWidth) * 100}vw`
}

export function pxToVh(px: number, baseHeight: number): string {
  return `${(px / baseHeight) * 100}vh`
}
