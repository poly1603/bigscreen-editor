/**
 * @bigscreen/editor — 大屏可视化编辑系统
 *
 * 一行代码启动：
 * ```ts
 * import { createBigscreen } from '@bigscreen/editor'
 * createBigscreen('#app')
 * ```
 */
import { createApp, type App, type Plugin } from 'vue'
import { createPinia } from 'pinia'
import { registerAllMaterials } from '@bigscreen/materials'
import { registerAllThemes } from '@bigscreen/theme'
import { registerAllTemplates } from '@bigscreen/template'
import type { CanvasConfig } from '@bigscreen/core'
import EditorApp from './EditorApp.vue'

export interface BigscreenOptions {
  /** 画布配置 */
  canvas?: Partial<CanvasConfig>
  /** 主题 ID */
  theme?: string
  /** 是否自动保存 */
  autoSave?: boolean
  /** 自动保存间隔 (ms) */
  autoSaveInterval?: number
  /** 挂载选择器或 DOM 元素 */
  target?: string | HTMLElement
}

/**
 * 创建并启动大屏编辑系统
 *
 * @example
 * ```ts
 * // 最简用法
 * import { createBigscreen } from '@bigscreen/editor'
 * createBigscreen('#app')
 *
 * // 带配置
 * createBigscreen('#app', {
 *   canvas: { width: 1920, height: 1080 },
 *   theme: 'tech-blue',
 *   autoSave: true,
 * })
 * ```
 */
export function createBigscreen(
  target: string | HTMLElement = '#app',
  options: BigscreenOptions = {}
): { app: App; mount: () => void; unmount: () => void } {
  // 1. 自动注册所有内置能力
  registerAllMaterials()
  registerAllThemes()
  registerAllTemplates()

  // 2. 创建 Vue 应用
  const app = createApp(EditorApp)
  const pinia = createPinia()
  app.use(pinia)

  // 3. 注入配置
  app.provide('bigscreenOptions', {
    canvas: {
      width: 1920,
      height: 1080,
      columns: 24,
      rowHeight: 45,
      backgroundColor: '#0a0e27',
      backgroundSize: 'cover',
      fontFamily: "'HarmonyOS Sans SC', 'Microsoft YaHei', sans-serif",
      fitMode: 'vw' as const,
      ...options.canvas,
    },
    theme: options.theme || 'tech-blue',
    autoSave: options.autoSave ?? true,
    autoSaveInterval: options.autoSaveInterval ?? 30000,
  })

  // 4. 返回挂载控制句柄
  let mounted = false

  return {
    app,
    mount() {
      if (mounted) return
      const el = typeof target === 'string' ? document.querySelector(target) : target
      if (!el) throw new Error(`[Bigscreen] Target "${target}" not found`)
      app.mount(el as HTMLElement)
      mounted = true
    },
    unmount() {
      if (!mounted) return
      app.unmount()
      mounted = false
    },
  }
}

/**
 * Vue 插件形式（可选）
 */
export const BigscreenPlugin: Plugin = {
  install(app: App) {
    registerAllMaterials()
    registerAllThemes()
    registerAllTemplates()
    app.provide('bigscreenOptions', {
      canvas: { width: 1920, height: 1080, columns: 24, rowHeight: 45, backgroundColor: '#0a0e27', backgroundSize: 'cover', fontFamily: 'sans-serif', fitMode: 'vw' },
      theme: 'tech-blue', autoSave: true, autoSaveInterval: 30000,
    })
  },
}

// Re-export 子包能力（用户按需使用）
export * from '@bigscreen/core'
export * from '@bigscreen/materials'
export * from '@bigscreen/theme'
export * from '@bigscreen/template'
export * from '@bigscreen/canvas'
export * from '@bigscreen/datasource'
export * from '@bigscreen/animation'
export * from '@bigscreen/dialog'
export * from '@bigscreen/interact'
export * from '@bigscreen/export'
export * from '@bigscreen/utils'
