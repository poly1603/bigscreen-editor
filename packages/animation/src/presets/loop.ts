export const loopPresets: Record<string, { keyframes: Record<string, any>[]; duration: number }> = {
  breathe: { keyframes: [{ opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }], duration: 3 },
  blink: { keyframes: [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }], duration: 1.5 },
  glow: { keyframes: [{ boxShadow: '0 0 5px rgba(0,212,255,0.3)' }, { boxShadow: '0 0 20px rgba(0,212,255,0.6)' }, { boxShadow: '0 0 5px rgba(0,212,255,0.3)' }], duration: 2 },
  spin: { keyframes: [{ rotation: 0 }, { rotation: 360 }], duration: 3 },
  float: { keyframes: [{ y: 0 }, { y: -8 }, { y: 0 }], duration: 2.5 },
  wave: { keyframes: [{ rotation: -3 }, { rotation: 3 }, { rotation: -3 }], duration: 1.8 },
}
