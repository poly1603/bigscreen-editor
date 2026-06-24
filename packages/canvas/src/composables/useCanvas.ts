import { ref, computed } from 'vue'

export function useCanvas() {
  const zoom = ref(100)
  const panX = ref(0)
  const panY = ref(0)
  const canvasWidth = ref(1920)
  const canvasHeight = ref(1080)

  const transformStyle = computed(() => ({
    transform: `scale(${zoom.value / 100}) translate(${panX.value}px, ${panY.value}px)`,
    transformOrigin: '0 0',
    width: `${canvasWidth.value}px`,
    height: `${canvasHeight.value}px`,
  }))

  function setZoom(value: number) {
    zoom.value = Math.max(10, Math.min(500, value))
  }

  function zoomIn(step = 10) { setZoom(zoom.value + step) }
  function zoomOut(step = 10) { setZoom(zoom.value - step) }
  function zoomReset() { zoom.value = 100; panX.value = 0; panY.value = 0 }

  function handleWheel(e: WheelEvent) {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault()
      const delta = e.deltaY > 0 ? -5 : 5
      setZoom(zoom.value + delta)
    }
  }

  let isPanning = false
  let startX = 0
  let startY = 0

  function startPan(e: MouseEvent) {
    isPanning = true
    startX = e.clientX - panX.value
    startY = e.clientY - panY.value
  }

  function doPan(e: MouseEvent) {
    if (!isPanning) return
    panX.value = e.clientX - startX
    panY.value = e.clientY - startY
  }

  function endPan() { isPanning = false }

  function setCanvasSize(w: number, h: number) {
    canvasWidth.value = w
    canvasHeight.value = h
  }

  return {
    zoom, panX, panY, canvasWidth, canvasHeight, transformStyle,
    setZoom, zoomIn, zoomOut, zoomReset,
    handleWheel, startPan, doPan, endPan, setCanvasSize,
  }
}
