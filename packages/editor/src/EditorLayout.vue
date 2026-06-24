<template>
  <div class="bs-editor-layout">
    <!-- Top Bar -->
    <TopBar @preview="$emit('preview')" />

    <div class="bs-editor-main">
      <!-- Left Panel: Materials -->
      <div class="bs-panel-left" :class="{ collapsed: leftCollapsed }">
        <div class="bs-panel-toggle" @click="leftCollapsed = !leftCollapsed">
          <span>{{ leftCollapsed ? '▶' : '◀' }}</span>
        </div>
        <MaterialPanel v-show="!leftCollapsed" />
      </div>

      <!-- Canvas Area -->
      <div class="bs-canvas-area">
        <CanvasWrapper ref="canvasWrapperRef">
          <EditCanvas
            ref="editCanvasRef"
            :columns="canvasConfig.columns"
            :row-height="canvasConfig.rowHeight"
            @widget-changed="onWidgetChanged"
          >
            <div
              v-for="widget in activeWidgets"
              :key="widget.id"
              :gs-id="widget.id"
              :gs-x="widget.grid.x"
              :gs-y="widget.grid.y"
              :gs-w="widget.grid.w"
              :gs-h="widget.grid.h"
              class="bs-widget-container"
              :class="{ 'bs-widget-selected': isSelected(widget.id) }"
              @click.stop="selectWidget(widget.id)"
            >
              <slot name="widget" :widget="widget" />
            </div>
          </EditCanvas>
        </CanvasWrapper>
      </div>

      <!-- Right Panel: Properties -->
      <div class="bs-panel-right" :class="{ collapsed: rightCollapsed }">
        <div class="bs-panel-toggle" @click="rightCollapsed = !rightCollapsed">
          <span>{{ rightCollapsed ? '◀' : '▶' }}</span>
        </div>
        <div v-show="!rightCollapsed" class="bs-panel-right-content">
          <div class="bs-right-tabs">
            <div v-for="tab in rightTabs" :key="tab.key" class="bs-right-tab"
              :class="{ active: activeRightTab === tab.key }"
              @click="activeRightTab = tab.key">
              {{ tab.label }}
            </div>
          </div>
          <PropertyPanel v-if="activeRightTab === 'props'" />
          <DataSourcePanel v-else-if="activeRightTab === 'data'" />
          <AnimationPanel v-else-if="activeRightTab === 'animation'" />
          <LayerPanel v-else-if="activeRightTab === 'layer'" />
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="bs-editor-bottom">
      <span>缩放: {{ zoom }}%</span>
      <span>画布: {{ canvasConfig.width }}×{{ canvasConfig.height }}</span>
      <span>物料: {{ activeWidgets.length }} 个</span>
      <span v-if="store.isDirty" style="color:#ffb800;">● 未保存</span>
      <span v-else style="color:#00ff88;">✓ 已保存</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProjectStore } from '@bigscreen/core'
import { CanvasWrapper, EditCanvas, useSelection } from '@bigscreen/canvas'
import TopBar from './toolbar/TopBar.vue'
import MaterialPanel from './panels/left/MaterialPanel.vue'
import PropertyPanel from './panels/right/PropertyPanel.vue'
import DataSourcePanel from './panels/right/DataSourcePanel.vue'
import AnimationPanel from './panels/right/AnimationPanel.vue'
import LayerPanel from './panels/right/LayerPanel.vue'

defineEmits<{ preview: [] }>()

const store = useProjectStore()
const { isSelected, select } = useSelection()

const leftCollapsed = ref(false)
const rightCollapsed = ref(false)
const activeRightTab = ref('props')
const zoom = ref(100)

const rightTabs = [
  { key: 'props', label: '属性' },
  { key: 'data', label: '数据' },
  { key: 'animation', label: '动画' },
  { key: 'layer', label: '图层' },
]

const activeWidgets = computed(() => store.activePage?.widgets || [])
const canvasConfig = computed(() => store.canvas)

function selectWidget(id: string) {
  select(id)
}

function onWidgetChanged(id: string, x: number, y: number, w: number, h: number) {
  store.updateWidgetGrid(id, { x, y, w, h })
}
</script>
