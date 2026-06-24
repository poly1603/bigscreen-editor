import type { App } from 'vue'
import type { BigscreenTemplate } from '@bigscreen/core'
import { registerTemplates } from './manager'

// @ts-ignore
import dataMonitorTemplate from './built-in/data-monitor.json'

const builtInTemplates: BigscreenTemplate[] = [
  dataMonitorTemplate as BigscreenTemplate,
]

export function registerAllTemplates(): void {
  registerTemplates(builtInTemplates)
}

export const TemplatePlugin = {
  install(_app: App) {
    registerAllTemplates()
  },
}

export { registerTemplate, registerTemplates, getTemplate, getAllTemplates, getTemplatesByCategory, searchTemplates, applyTemplate } from './manager'
