export const emphasisPresets: Record<string, { keyframes: Record<string, any>[] }> = {
  bounce: { keyframes: [{ y: 0 }, { y: -20 }, { y: 0 }, { y: -10 }, { y: 0 }] },
  flash: { keyframes: [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }] },
  pulse: { keyframes: [{ scale: 1 }, { scale: 1.05 }, { scale: 1 }] },
  rubberBand: { keyframes: [{ scaleX: 1, scaleY: 1 }, { scaleX: 1.25, scaleY: 0.75 }, { scaleX: 0.75, scaleY: 1.25 }, { scaleX: 1.15, scaleY: 0.85 }, { scaleX: 1 }] },
  shake: { keyframes: [{ x: 0 }, { x: -10 }, { x: 10 }, { x: -10 }, { x: 10 }, { x: 0 }] },
  swing: { keyframes: [{ rotation: 0 }, { rotation: 15 }, { rotation: -10 }, { rotation: 5 }, { rotation: 0 }] },
  tada: { keyframes: [{ scale: 1, rotation: 0 }, { scale: 0.9, rotation: -3 }, { scale: 1.1, rotation: 3 }, { scale: 1 }] },
  wobble: { keyframes: [{ x: 0, rotation: 0 }, { x: -25, rotation: -5 }, { x: 20, rotation: 3 }, { x: -15, rotation: -3 }, { x: 0, rotation: 0 }] },
}
