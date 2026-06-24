<template>
  <div class="bs-preview-mode" :style="previewStyle" @dblclick="$emit('exit')">
    <div class="bs-preview-exit-hint">双击退出预览 / ESC</div>
    <div class="bs-preview-grid" :style="gridStyle">
      <div v-for="w in widgets" :key="w.id"
        class="bs-preview-widget"
        :style="widgetStyle(w)">
        <MaterialRenderer :widget="w" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { WidgetInstance, CanvasConfig } from '@bigscreen/core'
import MaterialRenderer from './MaterialRenderer.vue'

const props = defineProps<{ widgets: WidgetInstance[]; canvas: CanvasConfig }>()
defineEmits<{ exit: [] }>()

const previewStyle = computed(() => ({
  width: '100vw', height: '100vh', overflow: 'hidden',
  background: props.canvas.backgroundColor,
  position: 'relative' as const,
}))

const gridStyle = computed(() => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${props.canvas.columns}, 1fr)`,
  gridTemplateRows: `repeat(${getMaxRow()}, ${props.canvas.rowHeight}px)`,
  width: props.canvas.fitMode === 'vw' ? '100vw' : `${props.canvas.width}px`,
  height: props.canvas.fitMode === 'vw' ? '100vh' : `${props.canvas.height}px`,
  overflow: 'hidden',
}))

function getMaxRow(): number {
  return props.widgets.reduce((max, w) => Math.max(max, w.grid.y + w.grid.h), 0)
}

function widgetStyle(w: WidgetInstance) {
  return {
    gridColumn: `${w.grid.x + 1} / ${w.grid.x + w.grid.w + 1}`,
    gridRow: `${w.grid.y + 1} / ${w.grid.y + w.grid.h + 1}`,
    minWidth: 0, minHeight: 0, overflow: 'hidden',
  }
}
</script>
