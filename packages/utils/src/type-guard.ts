export function isString(val: unknown): val is string {
  return typeof val === 'string'
}

export function isNumber(val: unknown): val is number {
  return typeof val === 'number' && !isNaN(val)
}

export function isBoolean(val: unknown): val is boolean {
  return typeof val === 'boolean'
}

export function isObject(val: unknown): val is Record<string, any> {
  return val !== null && typeof val === 'object' && !Array.isArray(val)
}

export function isArray(val: unknown): val is any[] {
  return Array.isArray(val)
}

export function isDefined<T>(val: T | undefined | null): val is T {
  return val !== undefined && val !== null
}

export function isEmpty(val: unknown): boolean {
  if (val === undefined || val === null) return true
  if (isString(val) || isArray(val)) return val.length === 0
  if (isObject(val)) return Object.keys(val).length === 0
  return false
}
