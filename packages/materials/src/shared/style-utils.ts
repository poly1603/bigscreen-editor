export function buildPaddingStyle(padding?: [number, number, number, number]): Record<string, string> {
  if (!padding) return {}
  return { padding: padding.map(p => `${p}px`).join(' ') }
}

export function buildBorderStyle(border?: { width: number; style: string; color: string }): Record<string, string> {
  if (!border || border.width === 0) return {}
  return { border: `${border.width}px ${border.style} ${border.color}` }
}

export function buildShadowStyle(shadow?: { x: number; y: number; blur: number; color: string }): Record<string, string> {
  if (!shadow) return {}
  return { boxShadow: `${shadow.x}px ${shadow.y}px ${shadow.blur}px ${shadow.color}` }
}

export function buildFontStyle(config: Record<string, any>): Record<string, string> {
  const style: Record<string, string> = {}
  if (config.fontSize) style.fontSize = `${config.fontSize}px`
  if (config.fontWeight) style.fontWeight = String(config.fontWeight)
  if (config.color) style.color = config.color
  if (config.textAlign) style.textAlign = config.textAlign
  if (config.lineHeight) style.lineHeight = `${config.lineHeight}`
  return style
}
