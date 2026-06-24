<template>
  <div
    class="bs-canvas-wrapper"
    @wheel="handleWheel"
    @mousedown="onMouseDown"
    @mousemove="onMouseMove"
    @mouseup="onMouseUp"
  >
    <div class="bs-canvas-inner" :style="transformStyle">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCanvas } from '../composables/useCanvas'

const { zoom, panX, panY, canvasWidth, canvasHeight, transformStyle,
  handleWheel, startPan, doPan, endPan, setZoom, zoomIn, zoomOut, zoomReset, setCanvasSize } = useCanvas()

let spaceDown = false

function onKeyDown(e: KeyboardEvent) {
  if (e.code === 'Space') spaceDown = true
}
function onKeyUp(e: KeyboardEvent) {
  if (e.code === 'Space') spaceDown = false
}
function onMouseDown(e: MouseEvent) {
  if (spaceDown || e.button === 1) startPan(e)
}
function onMouseMove(e: MouseEvent) { doPan(e) }
function onMouseUp() { endPan() }

defineExpose({ zoom, panX, panY, canvasWidth, canvasHeight, setZoom, zoomIn, zoomOut, zoomReset, setCanvasSize })
</script>
