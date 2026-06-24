<template>
  <div class="bs-layer-panel">
    <div class="bs-panel-header">
      <h4>图层</h4>
    </div>
    <div class="bs-layer-list">
      <div v-for="widget in widgets" :key="widget.id"
        class="bs-layer-item" :class="{ active: isSelected(widget.id) }"
        @click="select(widget.id)">
        <span class="bs-layer-icon">{{ getMaterialIcon(widget.type) }}</span>
        <span class="bs-layer-name">{{ getMaterialName(widget.type) }}</span>
        <div class="bs-layer-actions">
          <button class="bs-btn-icon" @click.stop="toggleVisible(widget.id)" :title="widget.visible ? '隐藏' : '显示'">
            {{ widget.visible ? '👁' : '👁‍🗨' }}
          </button>
          <button class="bs-btn-icon" @click.stop="toggleLock(widget.id)" :title="widget.locked ? '解锁' : '锁定'">
            {{ widget.locked ? '🔒' : '🔓' }}
          </button>
          <button class="bs-btn-icon" @click.stop="removeWidget(widget.id)" title="删除">🗑</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore, materialRegistry } from '@bigscreen/core'
import { useSelection } from '@bigscreen/canvas'

const store = useProjectStore()
const { isSelected, select } = useSelection()

const widgets = computed(() => store.activePage?.widgets || [])

function getMaterialIcon(type: string): string {
  return materialRegistry.get(type)?.icon || '📦'
}

function getMaterialName(type: string): string {
  return materialRegistry.get(type)?.name || type
}

function toggleVisible(id: string) {
  const w = widgets.value.find(w => w.id === id)
  if (w) store.updateWidget(id, { visible: !w.visible })
}

function toggleLock(id: string) {
  const w = widgets.value.find(w => w.id === id)
  if (w) store.updateWidget(id, { locked: !w.locked })
}

function removeWidget(id: string) {
  store.removeWidget(id)
}
</script>
