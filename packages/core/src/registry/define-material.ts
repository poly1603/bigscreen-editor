import type { MaterialDefinition } from '../types'

export function defineMaterial(def: MaterialDefinition): MaterialDefinition {
  return {
    ...def,
    defaultProps: def.defaultProps ?? {},
    defaultStyle: def.defaultStyle ?? {},
    minSize: def.minSize ?? { w: 1, h: 1 },
  }
}
