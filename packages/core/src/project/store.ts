import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  BigscreenProject, PageConfig, DialogConfig,
  WidgetInstance, CanvasConfig, MenuConfig, VariableConfig, DataSourceConfig,
} from '../types'
import { generateId, generateWidgetId, deepClone } from '@bigscreen/utils'

const DEFAULT_CANVAS: CanvasConfig = {
  width: 1920,
  height: 1080,
  columns: 24,
  rowHeight: 45,
  backgroundColor: '#0a0e27',
  backgroundSize: 'cover',
  fontFamily: "'HarmonyOS Sans SC', 'Microsoft YaHei', sans-serif",
  fitMode: 'vw',
  showGrid: false,
  showRuler: true,
}

const DEFAULT_MENU: MenuConfig = {
  enabled: true,
  position: 'top',
  style: 'tab',
  items: [],
  appearance: {
    backgroundColor: 'rgba(6, 30, 61, 0.85)',
    textColor: 'rgba(255, 255, 255, 0.7)',
    activeColor: '#00d4ff',
    fontSize: 16,
    height: 56,
    iconSize: 20,
  },
}

export const useProjectStore = defineStore('bigscreen-project', () => {
  // ═══ State ═══
  const project = ref<BigscreenProject>(createDefaultProject())
  const activePageId = ref<string>('')
  const activeDialogId = ref<string>('')
  const isDirty = ref(false)

  // ═══ Getters ═══
  const activePage = computed(() =>
    project.value.pages.find(p => p.id === activePageId.value)
  )
  const activeDialog = computed(() =>
    project.value.dialogs.find(d => d.id === activeDialogId.value)
  )
  const canvas = computed(() => ({
    ...DEFAULT_CANVAS,
    ...activePage.value?.canvas,
  }))
  const pages = computed(() =>
    [...project.value.pages].sort((a, b) => a.order - b.order)
  )
  const menu = computed(() => project.value.menu)

  // ═══ Actions ═══

  function createDefaultProject(): BigscreenProject {
    const firstPageId = generateId('page')
    return {
      meta: {
        name: '新建大屏项目',
        version: '1.0.0',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      canvas: { ...DEFAULT_CANVAS },
      theme: 'tech-blue',
      pages: [{
        id: firstPageId,
        name: '首页',
        path: '/home',
        icon: 'home',
        widgets: [],
        order: 1,
      }],
      dialogs: [],
      globalVariables: [],
      globalDataSources: [],
      globalStyles: {},
      menu: { ...DEFAULT_MENU },
    }
  }

  function initProject(config: BigscreenProject): void {
    project.value = config
    if (config.pages.length > 0) {
      activePageId.value = config.pages[0].id
    }
  }

  function resetProject(): void {
    project.value = createDefaultProject()
    activePageId.value = project.value.pages[0].id
    isDirty.value = false
  }

  // ─── 页面管理 ───

  function addPage(name: string, path?: string): PageConfig {
    const page: PageConfig = {
      id: generateId('page'),
      name,
      path: path || `/${name.toLowerCase().replace(/\s+/g, '-')}`,
      widgets: [],
      order: project.value.pages.length + 1,
    }
    project.value.pages.push(page)
    project.value.menu.items.push({
      id: generateId('menu'),
      pageId: page.id,
      label: name,
    })
    activePageId.value = page.id
    markDirty()
    return page
  }

  function removePage(pageId: string): void {
    const idx = project.value.pages.findIndex(p => p.id === pageId)
    if (idx === -1) return
    project.value.pages.splice(idx, 1)
    project.value.menu.items = project.value.menu.items.filter(i => i.pageId !== pageId)
    if (activePageId.value === pageId) {
      activePageId.value = project.value.pages[0]?.id || ''
    }
    markDirty()
  }

  function updatePage(pageId: string, changes: Partial<PageConfig>): void {
    const page = project.value.pages.find(p => p.id === pageId)
    if (page) {
      Object.assign(page, changes)
      markDirty()
    }
  }

  function switchPage(pageId: string): void {
    activePageId.value = pageId
  }

  // ─── 物料管理 ───

  function addWidget(widget: WidgetInstance): void {
    const page = activePage.value
    if (!page) return
    page.widgets.push(widget)
    markDirty()
  }

  function removeWidget(widgetId: string): void {
    const page = activePage.value
    if (!page) return
    page.widgets = page.widgets.filter(w => w.id !== widgetId)
    markDirty()
  }

  function updateWidget(widgetId: string, changes: Partial<WidgetInstance>): void {
    const page = activePage.value
    if (!page) return
    const widget = page.widgets.find(w => w.id === widgetId)
    if (widget) {
      Object.assign(widget, changes)
      markDirty()
    }
  }

  function updateWidgetGrid(widgetId: string, grid: Partial<WidgetInstance['grid']>): void {
    const page = activePage.value
    if (!page) return
    const widget = page.widgets.find(w => w.id === widgetId)
    if (widget) {
      Object.assign(widget.grid, grid)
      markDirty()
    }
  }

  function updateWidgetProps(widgetId: string, props: Record<string, any>): void {
    const page = activePage.value
    if (!page) return
    const widget = page.widgets.find(w => w.id === widgetId)
    if (widget) {
      Object.assign(widget.props, props)
      markDirty()
    }
  }

  function createWidgetInstance(type: string, grid: Partial<WidgetInstance['grid']> = {}): WidgetInstance {
    return {
      id: generateWidgetId(type),
      type,
      grid: { x: 0, y: 0, w: 6, h: 4, ...grid },
      props: {},
      style: {},
      visible: true,
      locked: false,
      animations: [],
      events: [],
    }
  }

  // ─── 弹窗管理 ───

  function addDialog(dialog: DialogConfig): void {
    project.value.dialogs.push(dialog)
    markDirty()
  }

  function removeDialog(dialogId: string): void {
    project.value.dialogs = project.value.dialogs.filter(d => d.id !== dialogId)
    if (activeDialogId.value === dialogId) activeDialogId.value = ''
    markDirty()
  }

  function updateDialog(dialogId: string, changes: Partial<DialogConfig>): void {
    const dialog = project.value.dialogs.find(d => d.id === dialogId)
    if (dialog) {
      Object.assign(dialog, changes)
      markDirty()
    }
  }

  // ─── 画布 ───

  function updateCanvas(changes: Partial<CanvasConfig>): void {
    Object.assign(project.value.canvas, changes)
    markDirty()
  }

  // ─── 菜单 ───

  function updateMenu(changes: Partial<MenuConfig>): void {
    Object.assign(project.value.menu, changes)
    markDirty()
  }

  // ─── 数据源 ───

  function addDataSource(ds: DataSourceConfig): void {
    project.value.globalDataSources.push(ds)
    markDirty()
  }

  function removeDataSource(dsId: string): void {
    project.value.globalDataSources = project.value.globalDataSources.filter(d => d.id !== dsId)
    markDirty()
  }

  function updateDataSource(dsId: string, changes: Partial<DataSourceConfig>): void {
    const ds = project.value.globalDataSources.find(d => d.id === dsId)
    if (ds) {
      Object.assign(ds, changes)
      markDirty()
    }
  }

  // ─── 变量 ───

  function addVariable(v: VariableConfig): void {
    project.value.globalVariables.push(v)
    markDirty()
  }

  function removeVariable(name: string): void {
    project.value.globalVariables = project.value.globalVariables.filter(v => v.name !== name)
    markDirty()
  }

  // ─── 主题 ───

  function setTheme(themeId: string): void {
    project.value.theme = themeId
    markDirty()
  }

  // ─── 持久化 ───

  function markDirty(): void {
    isDirty.value = true
    project.value.meta.updatedAt = new Date().toISOString()
  }

  function toJSON(): string {
    return JSON.stringify(project.value, null, 2)
  }

  function fromJSON(json: string): void {
    try {
      const config = JSON.parse(json) as BigscreenProject
      initProject(config)
    } catch (e) {
      console.error('[Bigscreen] Failed to parse project JSON:', e)
    }
  }

  function saveToLocalStorage(key = 'bigscreen-project'): void {
    localStorage.setItem(key, toJSON())
    isDirty.value = false
  }

  function loadFromLocalStorage(key = 'bigscreen-project'): boolean {
    const json = localStorage.getItem(key)
    if (json) {
      fromJSON(json)
      return true
    }
    return false
  }

  return {
    // state
    project, activePageId, activeDialogId, isDirty,
    // getters
    activePage, activeDialog, canvas, pages, menu,
    // actions
    initProject, resetProject,
    addPage, removePage, updatePage, switchPage,
    addWidget, removeWidget, updateWidget, updateWidgetGrid, updateWidgetProps, createWidgetInstance,
    addDialog, removeDialog, updateDialog,
    updateCanvas, updateMenu,
    addDataSource, removeDataSource, updateDataSource,
    addVariable, removeVariable,
    setTheme,
    toJSON, fromJSON, saveToLocalStorage, loadFromLocalStorage,
  }
})
