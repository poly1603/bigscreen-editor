<template>
  <div class="bs-ruler-container">
    <canvas ref="rulerCanvas" class="bs-ruler-canvas" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const props = defineProps<{ zoom: number; canvasWidth: number; canvasHeight: number }>()
const rulerCanvas = ref<HTMLCanvasElement>()

function draw() {
  if (!rulerCanvas.value) return
  const ctx = rulerCanvas.value.getContext('2d')!
  const w = rulerCanvas.value.parentElement!.clientWidth
  const h = 20
  rulerCanvas.value.width = w
  rulerCanvas.value.height = h

  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = '#161b22'
  ctx.fillRect(0, 0, w, h)

  const step = getStep(props.zoom)
  ctx.strokeStyle = '#30363d'
  ctx.fillStyle = '#8b949e'
  ctx.font = '10px sans-serif'

  for (let px = 0; px < w; px += step) {
    const realPx = (px / props.zoom) * 100
    ctx.beginPath()
    ctx.moveTo(px, h)
    ctx.lineTo(px, h - 8)
    ctx.stroke()
    if (px % (step * 2) === 0) {
      ctx.fillText(Math.round(realPx).toString(), px + 2, 10)
    }
  }
}

function getStep(zoom: number): number {
  if (zoom >= 200) return 20
  if (zoom >= 100) return 50
  if (zoom >= 50) return 100
  return 200
}

onMounted(draw)
watch(() => props.zoom, draw)
</script>
