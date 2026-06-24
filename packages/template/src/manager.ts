import type { BigscreenTemplate, BigscreenProject } from '@bigscreen/core'
import { generateId, deepClone } from '@bigscreen/utils'

const templates = new Map<string, BigscreenTemplate>()

export function registerTemplate(template: BigscreenTemplate): void {
  templates.set(template.id, template)
}

export function registerTemplates(list: BigscreenTemplate[]): void {
  list.forEach(t => registerTemplate(t))
}

export function getTemplate(id: string): BigscreenTemplate | undefined {
  return templates.get(id)
}

export function getAllTemplates(): BigscreenTemplate[] {
  return Array.from(templates.values())
}

export function getTemplatesByCategory(category: string): BigscreenTemplate[] {
  return getAllTemplates().filter(t => t.category === category)
}

export function searchTemplates(keyword: string): BigscreenTemplate[] {
  const kw = keyword.toLowerCase()
  return getAllTemplates().filter(t =>
    t.name.toLowerCase().includes(kw) ||
    t.description.toLowerCase().includes(kw) ||
    t.tags.some(tag => tag.toLowerCase().includes(kw))
  )
}

export function applyTemplate(templateId: string, customizations?: Record<string, any>): BigscreenProject | null {
  const template = templates.get(templateId)
  if (!template) return null

  const config = deepClone(template.config)

  if (customizations && template.customizable) {
    // Apply color customizations
    if (customizations.colors && template.customizable.colors) {
      for (const colorDef of template.customizable.colors) {
        if (customizations.colors[colorDef.key]) {
          // Replace color in config (simplified)
          replaceColorInConfig(config, colorDef.defaultValue, customizations.colors[colorDef.key])
        }
      }
    }
  }

  return config
}

function replaceColorInConfig(config: BigscreenProject, oldColor: string, newColor: string): void {
  config.canvas.backgroundColor = config.canvas.backgroundColor.replace(oldColor, newColor)
  // Walk through widgets and replace colors
  for (const page of config.pages) {
    for (const widget of page.widgets) {
      for (const [key, val] of Object.entries(widget.props)) {
        if (typeof val === 'string' && val === oldColor) {
          widget.props[key] = newColor
        }
      }
    }
  }
}
