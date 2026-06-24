import type { PropSchema, VisibleCondition } from '../types'

export function resolveDefaultValues(schemas: PropSchema[]): Record<string, any> {
  const defaults: Record<string, any> = {}
  for (const schema of schemas) {
    if (schema.defaultValue !== undefined) {
      defaults[schema.key] = schema.defaultValue
    }
  }
  return defaults
}

export function groupSchemas(schemas: PropSchema[]): Map<string, PropSchema[]> {
  const groups = new Map<string, PropSchema[]>()
  for (const schema of schemas) {
    const group = schema.group || '基本'
    if (!groups.has(group)) groups.set(group, [])
    groups.get(group)!.push(schema)
  }
  return groups
}

export function isVisible(condition: VisibleCondition, props: Record<string, any>): boolean {
  const value = props[condition.key]
  switch (condition.operator) {
    case 'eq': return value === condition.value
    case 'neq': return value !== condition.value
    case 'gt': return value > condition.value
    case 'lt': return value < condition.value
    case 'in': return Array.isArray(condition.value) && condition.value.includes(value)
    case 'contains': return typeof value === 'string' && value.includes(condition.value)
    default: return true
  }
}

export function resolveVisibleSchemas(
  schemas: PropSchema[],
  props: Record<string, any>
): PropSchema[] {
  return schemas.filter(s => {
    if (!s.visibleWhen) return true
    return isVisible(s.visibleWhen, props)
  })
}
