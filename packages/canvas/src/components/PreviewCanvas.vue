<template>
  <div class="bs-preview-canvas" :style="containerStyle">
    <div
      v-for="widget in widgets"
      :key="widget.id"
      class="bs-preview-widget"
      :style="getWidgetStyle(widget)"
    >
      <slot name="widget" :widget="widget" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { WidgetInstance, CanvasConfig } from '@bigscreen/core'

const props = defineProps<{
  widgets: WidgetInstance[]
  canvas: CanvasConfig
  fitMode?: 'px' | 'vw'
}>()

const containerStyle = computed(() => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${props.canvas.columns}, 1fr)`,
  gridTemplateRows: `repeat(${getRowspan()}, ${props.canvas.rowHeight}px)`,
  width: props.fitMode === 'vw' ? '100vw' : `${props.canvas.width}px`,
  height: props.fitMode === 'vw' ? `${(props.canvas.height / props.canvas.width) * 100}vw` : `${props.canvas.height}px`,
  backgroundColor: props.canvas.backgroundColor,
  backgroundImage: props.canvas.backgroundImage ? `url(${props.canvas.backgroundImage})` : undefined,
  backgroundSize: props.canvas.backgroundSize,
  overflow: 'hidden',
  position: 'relative',
}))

function getRowspan(): number {
  return props.widgets.reduce((max, w) => Math.max(max, w.grid.y + w.grid.h), 0)
}

function getWidgetStyle(widget: WidgetInstance) {
  return {
    gridColumn: `${widget.grid.x + 1} / ${widget.grid.x + widget.grid.w + 1}`,
    gridRow: `${widget.grid.y + 1} / ${widget.grid.y + widget.grid.h + 1}`,
    minWidth: 0,
    minHeight: 0,
    overflow: 'hidden',
    opacity: widget.style.opacity ?? 1,
    zIndex: widget.style.zIndex ?? 0,
    ...widget.style,
  }
}
</script>
