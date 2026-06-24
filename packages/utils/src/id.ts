import { nanoid } from 'nanoid'

export function generateId(prefix = ''): string {
  return prefix ? `${prefix}-${nanoid(8)}` : nanoid(12)
}

export function generateWidgetId(type: string): string {
  return `${type}-${nanoid(6)}`
}
