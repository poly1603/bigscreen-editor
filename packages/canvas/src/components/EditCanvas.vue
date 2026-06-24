<template>
  <div ref="gridStackEl" class="bs-edit-canvas gs-grid-stack">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps<{
  columns?: number
  rowHeight?: number
  animate?: boolean
}>()

const emit = defineEmits<{
  'widget-added': [id: string, x: number, y: number, w: number, h: number]
  'widget-removed': [id: string]
  'widget-changed': [id: string, x: number, y: number, w: number, h: number]
}>()

const gridStackEl = ref<HTMLElement>()
let gridStack: any = null

onMounted(async () => {
  const { GridStack } = await import('gridstack')
  gridStack = GridStack.init({
    column: props.columns ?? 24,
    rowHeight: props.rowHeight ?? 45,
    animate: props.animate ?? true,
    float: true,
    disableResize: false,
    disableDrag: false,
    margin: 0,
    acceptWidgets: true,
  }, gridStackEl.value!)

  gridStack.on('added', (_: any, items: any[]) => {
    items.forEach((item: any) => {
      emit('widget-added', item.id, item.x, item.y, item.w, item.h)
    })
  })

  gridStack.on('removed', (_: any, items: any[]) => {
    items.forEach((item: any) => {
      emit('widget-removed', item.id)
    })
  })

  gridStack.on('change', (_: any, items: any[]) => {
    items.forEach((item: any) => {
      emit('widget-changed', item.id, item.x, item.y, item.w, item.h)
    })
  })
})

onUnmounted(() => {
  gridStack?.destroy()
})

function addWidget(id: string, x: number, y: number, w: number, h: number) {
  const el = document.createElement('div')
  el.setAttribute('gs-id', id)
  gridStack?.addWidget(el, { id, x, y, w, h })
}

function removeWidget(id: string) {
  const el = gridStackEl.value?.querySelector(`[gs-id="${id}"]`)
  if (el) gridStack?.removeWidget(el)
}

function updateWidget(id: string, x: number, y: number, w: number, h: number) {
  const el = gridStackEl.value?.querySelector(`[gs-id="${id}"]`)
  if (el) gridStack?.update(el, { x, y, w, h })
}

defineExpose({ addWidget, removeWidget, updateWidget })
</script>
