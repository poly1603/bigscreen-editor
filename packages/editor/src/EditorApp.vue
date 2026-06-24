<template>
  <div class="bs-editor-root" :class="{ 'bs-preview-mode': previewMode }">
    <!-- 编辑模式 -->
    <template v-if="!previewMode">
      <TopBar @preview="previewMode = true" @export-html="doExportHTML" @export-json="doExportJSON" />

      <div class="bs-editor-main">
        <!-- 左侧物料面板 -->
        <aside class="bs-panel-left" :class="{ collapsed: leftCollapsed }">
          <button class="bs-collapse-btn" @click="leftCollapsed = !leftCollapsed">
            {{ leftCollapsed ? '☰' : '◀' }}
          </button>
          <MaterialPanel v-if="!leftCollapsed" />
        </aside>

        <!-- 画布区域 -->
        <main class="bs-canvas-area" ref="canvasAreaRef"
          @wheel.prevent="onCanvasWheel"
          @dragover.prevent
          @drop="onCanvasDrop">
          <div class="bs-canvas-viewport" :style="viewportStyle">
            <div class="bs-canvas-content" :style="canvasContentStyle"
              @mousedown="onCanvasMouseDown">
              <!-- GridStack 画布 -->
              <div ref="gridStackRef" class="gs-grid-stack bs-grid-canvas">
                <div v-for="w in currentPageWidgets" :key="w.id"
                  :gs-id="w.id"
                  :gs-x="w.grid.x"
                  :gs-y="w.grid.y"
                  :gs-w="w.grid.w"
                  :gs-h="w.grid.h"
                  :gs-min-w="w.grid.minW"
                  :gs-min-h="w.grid.minH"
                  :gs-no-resize="w.locked || undefined"
                  :gs-no-move="w.locked || undefined"
                  class="bs-widget-slot"
                  :class="{ 'bs-selected': selectedIds.has(w.id), 'bs-locked': w.locked }"
                  @click.stop="onWidgetClick(w.id, $event)"
                  @contextmenu.prevent="onWidgetContext(w.id, $event)">
                  <MaterialRenderer :widget="w" />
                  <!-- 选中手柄 -->
                  <div v-if="selectedIds.has(w.id)" class="bs-selection-overlay">
                    <div class="bs-sel-handle bs-sel-tl" /><div class="bs-sel-handle bs-sel-tr" />
                    <div class="bs-sel-handle bs-sel-bl" /><div class="bs-sel-handle bs-sel-br" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 标尺 -->
          <Ruler v-if="showRuler" :zoom="zoom" :canvas-width="canvas.width" :canvas-height="canvas.height" />
          <!-- 缩放控制 -->
          <ZoomBar v-model:zoom="zoom" @reset="resetView" />
        </main>

        <!-- 右侧属性面板 -->
        <aside class="bs-panel-right" :class="{ collapsed: rightCollapsed }">
          <button class="bs-collapse-btn bs-collapse-right" @click="rightCollapsed = !rightCollapsed">
            {{ rightCollapsed ? '☰' : '▶' }}
          </button>
          <div v-if="!rightCollapsed" class="bs-right-inner">
            <div class="bs-right-tabs">
              <button v-for="t in rightTabs" :key="t.key" class="bs-tab" :class="{ active: activeTab === t.key }"
                @click="activeTab = t.key">{{ t.label }}</button>
            </div>
            <div class="bs-right-content">
              <PropertyPanel v-if="activeTab === 'props'" />
              <DataSourcePanel v-else-if="activeTab === 'data'" />
              <AnimationPanel v-else-if="activeTab === 'anim'" />
              <InteractionPanel v-else-if="activeTab === 'event'" />
              <LayerPanel v-else-if="activeTab === 'layer'" />
              <PagePanel v-else-if="activeTab === 'page'" />
              <CanvasSettingsPanel v-else-if="activeTab === 'canvas'" />
              <DialogPanel v-else-if="activeTab === 'dialog'" />
            </div>
          </div>
        </aside>
      </div>

      <!-- 底部状态栏 -->
      <footer class="bs-status-bar">
        <span>📐 {{ canvas.width }}×{{ canvas.height }}</span>
        <span>🔍 {{ Math.round(zoom) }}%</span>
        <span>📦 {{ currentPageWidgets.length }} 物料</span>
        <span>📄 {{ project.pages.length }} 页面</span>
        <span v-if="isDirty" class="bs-status-dirty">● 未保存</span>
        <span v-else class="bs-status-saved">✓ 已保存</span>
      </footer>
    </template>

    <!-- 预览模式 -->
    <template v-else>
      <PreviewMode :widgets="currentPageWidgets" :canvas="canvas" @exit="previewMode = false" />
    </template>

    <!-- 全局弹窗容器 -->
    <DialogOverlay />
    <!-- 模板画廊 -->
    <TemplateGallery v-if="showTemplateGallery" @close="showTemplateGallery = false" @apply="onApplyTemplate" />
    <!-- 右键菜单 -->
    <ContextMenu v-if="contextMenu" :x="contextMenu.x" :y="contextMenu.y" :widget-id="contextMenu.widgetId"
      @close="contextMenu = null" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick, provide, inject } from 'vue'
import { useProjectStore, materialRegistry, eventBus } from '@bigscreen/core'
import { useSelection, gridToCSS } from '@bigscreen/canvas'
import { dataSourceManager } from '@bigscreen/datasource'
import { applyTheme } from '@bigscreen/theme'
import { applyTemplate, getTemplate } from '@bigscreen/template'
import { useDialogManager } from '@bigscreen/dialog'
import { debounce, generateId, generateWidgetId, downloadJSON, downloadHTML } from '@bigscreen/utils'
import { generateExportHTML } from '@bigscreen/export'

// Composables
import MaterialRenderer from './components/MaterialRenderer.vue'
import TopBar from './toolbar/TopBar.vue'
import MaterialPanel from './panels/left/MaterialPanel.vue'
import PropertyPanel from './panels/right/PropertyPanel.vue'
import DataSourcePanel from './panels/right/DataSourcePanel.vue'
import AnimationPanel from './panels/right/AnimationPanel.vue'
import InteractionPanel from './panels/right/InteractionPanel.vue'
import LayerPanel from './panels/right/LayerPanel.vue'
import PagePanel from './panels/right/PagePanel.vue'
import CanvasSettingsPanel from './panels/right/CanvasSettingsPanel.vue'
import DialogPanel from './panels/right/DialogPanel.vue'
import PreviewMode from './components/PreviewMode.vue'
import DialogOverlay from './components/DialogOverlay.vue'
import TemplateGallery from './template/TemplateGallery.vue'
import ContextMenu from './components/ContextMenu.vue'
import Ruler from './components/Ruler.vue'
import ZoomBar from './components/ZoomBar.vue'

const options = inject<any>('bigscreenOptions', {})
const store = useProjectStore()
const { selectedIds, select, addToSelection, toggleSelection, clearSelection, isSelected } = useSelection()
const { open: openDialog } = useDialogManager()

// ═══ State ═══
const previewMode = ref(false)
const leftCollapsed = ref(false)
const rightCollapsed = ref(false)
const activeTab = ref('props')
const zoom = ref(100)
const panX = ref(0)
const panY = ref(0)
const showRuler = ref(true)
const showTemplateGallery = ref(false)
const contextMenu = ref<{ x: number; y: number; widgetId: string } | null>(null)
const gridStackRef = ref<HTMLElement>()
const canvasAreaRef = ref<HTMLElement>()
let gridStack: any = null

const rightTabs = [
  { key: 'props', label: '属性' },
  { key: 'data', label: '数据' },
  { key: 'anim', label: '动画' },
  { key: 'event', label: '交互' },
  { key: 'layer', label: '图层' },
  { key: 'page', label: '页面' },
  { key: 'canvas', label: '画布' },
  { key: 'dialog', label: '弹窗' },
]

// ═══ Computed ═══
const project = computed(() => store.project)
const canvas = computed(() => store.canvas)
const isDirty = computed(() => store.isDirty)
const currentPageWidgets = computed(() => store.activePage?.widgets ?? [])

const viewportStyle = computed(() => ({
  width: '100%', height: '100%', overflow: 'hidden',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
}))

const canvasContentStyle = computed(() => ({
  transform: `scale(${zoom.value / 100}) translate(${panX.value}px, ${panY.value}px)`,
  transformOrigin: '0 0',
  width: `${canvas.value.width}px`,
  height: `${canvas.value.height}px`,
  background: canvas.value.backgroundColor,
  backgroundImage: canvas.value.backgroundImage ? `url(${canvas.value.backgroundImage})` : undefined,
  backgroundSize: canvas.value.backgroundSize,
  position: 'relative' as const,
  flexShrink: 0,
}))

// ═══ GridStack 初始化 ═══
async function initGridStack() {
  if (!gridStackRef.value) return
  const { GridStack } = await import('gridstack')
  gridStack = GridStack.init({
    column: canvas.value.columns,
    rowHeight: canvas.value.rowHeight,
    animate: true,
    float: true,
    margin: 0,
    acceptWidgets: true,
    disableResize: false,
    disableDrag: false,
  }, gridStackRef.value)

  gridStack.on('change', (_: any, items: any[]) => {
    items.forEach((item: any) => {
      store.updateWidgetGrid(item.id, { x: item.x, y: item.y, w: item.w, h: item.h })
    })
  })

  gridStack.on('added', (_: any, items: any[]) => {
    items.forEach((item: any) => {
      if (!store.activePage?.widgets.find(w => w.id === item.id)) {
        // New widget dropped from material panel
      }
    })
  })
}

// ═══ 画布交互 ═══
function onCanvasWheel(e: WheelEvent) {
  if (e.ctrlKey || e.metaKey) {
    zoom.value = Math.max(10, Math.min(500, zoom.value + (e.deltaY > 0 ? -5 : 5)))
  }
}

let isPanning = false
let panStartX = 0
let panStartY = 0

function onCanvasMouseDown(e: MouseEvent) {
  if (e.button === 1 || (e.button === 0 && e.altKey)) {
    isPanning = true
    panStartX = e.clientX - panX.value
    panStartY = e.clientY - panY.value
    window.addEventListener('mousemove', onPanMove)
    window.addEventListener('mouseup', onPanEnd)
  } else if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('bs-grid-canvas')) {
    clearSelection()
  }
}

function onPanMove(e: MouseEvent) {
  if (!isPanning) return
  panX.value = e.clientX - panStartX
  panY.value = e.clientY - panStartY
}

function onPanEnd() {
  isPanning = false
  window.removeEventListener('mousemove', onPanMove)
  window.removeEventListener('mouseup', onPanEnd)
}

function resetView() {
  zoom.value = 100; panX.value = 0; panY.value = 0
}

// ═══ 物料拖放 ═══
function onCanvasDrop(e: DragEvent) {
  const type = e.dataTransfer?.getData('application/material-type')
  if (!type || !gridStack) return
  const def = materialRegistry.get(type)
  if (!def) return

  const widget = store.createWidgetInstance(type, def.defaultSize)
  widget.props = { ...def.defaultProps }
  widget.style = { ...def.defaultStyle }
  store.addWidget(widget)

  nextTick(() => {
    // GridStack will pick up the new gs-* attributes
    gridStack.makeWidget(gridStackRef.value!.querySelector(`[gs-id="${widget.id}"]`)!)
    select(widget.id)
    activeTab.value = 'props'
  })
}

// ═══ 物料选择 ═══
function onWidgetClick(id: string, e: MouseEvent) {
  if (e.ctrlKey || e.metaKey) {
    toggleSelection(id)
  } else {
    select(id)
  }
  activeTab.value = 'props'
}

function onWidgetContext(id: string, e: MouseEvent) {
  contextMenu.value = { x: e.clientX, y: e.clientY, widgetId: id }
}

// ═══ 模板 ═══
function onApplyTemplate(templateId: string) {
  const config = applyTemplate(templateId)
  if (config) {
    store.initProject(config)
    showTemplateGallery.value = false
  }
}

// ═══ 导出 ═══
function doExportHTML() {
  const html = generateExportHTML(store.project)
  downloadHTML(html, `${store.project.meta.name}.html`)
}

function doExportJSON() {
  downloadJSON(store.project, `${store.project.meta.name}.json`)
}

// ═══ 自动保存 ═══
const autoSave = debounce(() => {
  store.saveToLocalStorage()
}, 3000)

watch(() => store.isDirty, (v) => { if (v && options.autoSave !== false) autoSave() })

// ═══ 快捷键 ═══
function onKeyDown(e: KeyboardEvent) {
  const ctrl = e.ctrlKey || e.metaKey
  if (ctrl && e.key === 'z' && !e.shiftKey) { e.preventDefault(); /* undo */ }
  if (ctrl && e.key === 'z' && e.shiftKey) { e.preventDefault(); /* redo */ }
  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return
    selectedIds.value.forEach(id => store.removeWidget(id))
    clearSelection()
  }
  if (ctrl && e.key === 's') { e.preventDefault(); store.saveToLocalStorage() }
  if (ctrl && e.key === 'e') { e.preventDefault(); doExportHTML() }
  if (ctrl && e.key === 'a') {
    if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return
    e.preventDefault()
    currentPageWidgets.value.forEach(w => addToSelection(w.id))
  }
  if (e.key === 'Escape') { clearSelection(); previewMode.value = false; contextMenu.value = null }
  if (e.key === ' ') { e.preventDefault() } // Space for pan
}

// ═══ 事件总线监听 ═══
function setupEventBus() {
  eventBus.on('dialog:open', (dialogId: string, params: any) => {
    const dialog = store.project.dialogs.find(d => d.id === dialogId)
    if (dialog) openDialog(dialogId, dialog, params)
  })
  eventBus.on('dialog:close', (dialogId: string) => {
    // handled by dialog manager
  })
  eventBus.on('page:switch', (pageId: string) => {
    store.switchPage(pageId)
  })
}

// ═══ 生命周期 ═══
onMounted(async () => {
  // 加载已保存项目或显示模板画廊
  const loaded = store.loadFromLocalStorage()
  if (!loaded) {
    // 首次使用，初始化默认项目
    store.resetProject()
  }

  // 应用主题
  const theme = options.theme || store.project.theme || 'tech-blue'
  const { themePresets } = await import('@bigscreen/theme')
  const themeObj = themePresets.find(t => t.id === theme)
  if (themeObj) applyTheme(themeObj)

  await nextTick()
  await initGridStack()
  setupEventBus()
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  gridStack?.destroy()
  dataSourceManager.destroy()
  eventBus.clear()
})
</script>
