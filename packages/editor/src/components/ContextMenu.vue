<template>
  <Teleport to="body">
    <div class="bs-context-menu-overlay" @click="$emit('close')" @contextmenu.prevent="$emit('close')">
      <div class="bs-context-menu" :style="{ left: x + 'px', top: y + 'px' }" @click.stop>
        <button class="bs-ctx-item" @click="doCopy">📋 复制</button>
        <button class="bs-ctx-item" @click="doDuplicate">📑 复制物料</button>
        <div class="bs-ctx-divider" />
        <button class="bs-ctx-item" @click="doLock">{{ isLocked ? '🔓 解锁' : '🔒 锁定' }}</button>
        <button class="bs-ctx-item" @click="doHide">{{ isVisible ? '👁‍🗨 隐藏' : '👁 显示' }}</button>
        <div class="bs-ctx-divider" />
        <button class="bs-ctx-item" @click="doBringTop">⬆ 置顶</button>
        <button class="bs-ctx-item" @click="doBringBottom">⬇ 置底</button>
        <div class="bs-ctx-divider" />
        <button class="bs-ctx-item bs-ctx-danger" @click="doDelete">🗑 删除</button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore } from '@bigscreen/core'
import { generateWidgetId } from '@bigscreen/utils'

const props = defineProps<{ x: number; y: number; widgetId: string }>()
const emit = defineEmits<{ close: [] }>()
const store = useProjectStore()

const widget = computed(() => store.activePage?.widgets.find(w => w.id === props.widgetId))
const isLocked = computed(() => widget.value?.locked ?? false)
const isVisible = computed(() => widget.value?.visible ?? true)

function doCopy() {
  // Copy to clipboard (simplified)
  emit('close')
}

function doDuplicate() {
  if (!widget.value) return
  const newWidget = {
    ...JSON.parse(JSON.stringify(widget.value)),
    id: generateWidgetId(widget.value.type),
    grid: { ...widget.value.grid, x: widget.value.grid.x + 1, y: widget.value.grid.y + 1 },
  }
  store.addWidget(newWidget)
  emit('close')
}

function doLock() {
  if (widget.value) store.updateWidget(props.widgetId, { locked: !widget.value.locked })
  emit('close')
}

function doHide() {
  if (widget.value) store.updateWidget(props.widgetId, { visible: !widget.value.visible })
  emit('close')
}

function doBringTop() {
  if (widget.value) store.updateWidget(props.widgetId, { style: { ...widget.value.style, zIndex: 999 } })
  emit('close')
}

function doBringBottom() {
  if (widget.value) store.updateWidget(props.widgetId, { style: { ...widget.value.style, zIndex: 0 } })
  emit('close')
}

function doDelete() {
  store.removeWidget(props.widgetId)
  emit('close')
}
</script>
