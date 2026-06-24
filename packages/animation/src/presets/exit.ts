export const exitPresets: Record<string, { from: Record<string, any>; to: Record<string, any> }> = {
  fadeOut: { from: { opacity: 1 }, to: { opacity: 0 } },
  fadeOutUp: { from: { opacity: 1 }, to: { opacity: 0, y: -40 } },
  fadeOutDown: { from: { opacity: 1 }, to: { opacity: 0, y: 40 } },
  fadeOutLeft: { from: { opacity: 1 }, to: { opacity: 0, x: -40 } },
  fadeOutRight: { from: { opacity: 1 }, to: { opacity: 0, x: 40 } },
  slideOutUp: { from: { y: 0, opacity: 1 }, to: { y: '-100%', opacity: 0 } },
  slideOutDown: { from: { y: 0, opacity: 1 }, to: { y: '100%', opacity: 0 } },
  zoomOut: { from: { scale: 1, opacity: 1 }, to: { scale: 0, opacity: 0 } },
  bounceOut: { from: { scale: 1 }, to: { scale: 0.3, opacity: 0 } },
  rotateOut: { from: { rotation: 0, opacity: 1 }, to: { rotation: 180, opacity: 0 } },
  flipOutX: { from: { rotationX: 0, opacity: 1 }, to: { rotationX: 90, opacity: 0 } },
  rollOut: { from: { x: 0, rotation: 0, opacity: 1 }, to: { x: '100%', rotation: 120, opacity: 0 } },
}
