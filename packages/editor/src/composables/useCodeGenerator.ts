import type { BigscreenProject } from '@bigscreen/core'
import { generateExportHTML, generateVuePage, generateRouterConfig } from '@bigscreen/export'
import { downloadJSON, downloadHTML } from '@bigscreen/utils'

export function useCodeGenerator() {
  function exportHTML(project: BigscreenProject) {
    const html = generateExportHTML(project)
    downloadHTML(html, `${project.meta.name}.html`)
  }

  function exportJSON(project: BigscreenProject) {
    downloadJSON(project, `${project.meta.name}.json`)
  }

  function exportVue(project: BigscreenProject) {
    // Generate all page files
    const files: Record<string, string> = {}
    for (const page of project.pages) {
      files[`src/pages/${page.name}.vue`] = generateVuePage(page, project)
    }
    files['src/router/index.ts'] = generateRouterConfig(project)
    downloadJSON(files, `${project.meta.name}-vue-files.json`)
  }

  return { exportHTML, exportJSON, exportVue }
}
