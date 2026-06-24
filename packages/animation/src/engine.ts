import type { AnimationConfig } from '@bigscreen/core'
import { entrancePresets } from './presets/entrance'
import { exitPresets } from './presets/exit'
import { emphasisPresets } from './presets/emphasis'
import { loopPresets } from './presets/loop'

export function applyAnimation(el: HTMLElement, config: AnimationConfig): (() => void) | void {
  const { type, preset, duration, delay, easing, iterationCount } = config

  if (type === 'entrance' || type === 'exit') {
    const presets = type === 'entrance' ? entrancePresets : exitPresets
    const anim = presets[preset]
    if (!anim) return

    const keyframes = [
      { ...anim.from, offset: 0 },
      { ...anim.to, offset: 1 },
    ]

    const animation = el.animate(keyframes, {
      duration,
      delay,
      easing: mapEasing(easing),
      iterations: iterationCount === -1 ? Infinity : iterationCount || 1,
      fill: config.fillMode || 'forwards',
    })

    return () => animation.cancel()
  }

  if (type === 'emphasis' || type === 'loop') {
    const presets = type === 'emphasis' ? emphasisPresets : loopPresets
    const anim = presets[preset]
    if (!anim) return

    const keyframes = 'keyframes' in anim ? anim.keyframes : []
    const animDuration = 'duration' in anim ? anim.duration * 1000 : duration

    const animation = el.animate(keyframes, {
      duration: animDuration,
      delay,
      easing: mapEasing(easing),
      iterations: iterationCount === -1 ? Infinity : iterationCount || Infinity,
      direction: config.direction || 'normal',
    })

    return () => animation.cancel()
  }
}

function mapEasing(easing: string): string {
  const map: Record<string, string> = {
    'linear': 'linear',
    'ease': 'ease',
    'ease-in': 'ease-in',
    'ease-out': 'ease-out',
    'ease-in-out': 'ease-in-out',
    'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    'elastic': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  }
  return map[easing] || easing
}

export function generateCSSKeyframes(preset: string, type: string): string {
  const presets = type === 'entrance' ? entrancePresets : type === 'exit' ? exitPresets : {}
  const anim = presets[preset]
  if (!anim) return ''

  return `@keyframes ${preset} {
  from { ${objectToCSS(anim.from)} }
  to { ${objectToCSS(anim.to)} }
}`
}

function objectToCSS(obj: Record<string, any>): string {
  return Object.entries(obj)
    .filter(([k]) => k !== 'ease')
    .map(([k, v]) => `${camelToKebab(k)}: ${v}`)
    .join('; ')
}

function camelToKebab(s: string): string {
  return s.replace(/([A-Z])/g, '-$1').toLowerCase()
}
