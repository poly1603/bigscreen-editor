import type { BigscreenProject, PageConfig } from '@bigscreen/core'

export function generateVuePage(page: PageConfig, project: BigscreenProject): string {
  const canvas = project.canvas

  const widgetImports = page.widgets.map(w =>
    `import ${toPascal(w.id)} from '@/materials/${w.type}/index.ts'`
  ).join('\n')

  const widgetRegistrations = page.widgets.map(w =>
    `    '${w.id}': ${toPascal(w.id)},`
  ).join('\n')

  return `<template>
  <div class="bs-page bs-page-${page.id}" :style="pageStyle">
    <GridContainer :columns="${canvas.columns}" :row-height="${canvas.rowHeight}" :gap="0">
      <GridItem
        v-for="widget in widgets"
        :key="widget.id"
        :x="widget.grid.x"
        :y="widget.grid.y"
        :w="widget.grid.w"
        :h="widget.grid.h"
      >
        <WidgetRenderer :type="widget.type" :config="widget.props" :style="widget.style" />
      </GridItem>
    </GridContainer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore } from '@bigscreen/core'
import { GridContainer, GridItem, WidgetRenderer } from '@bigscreen/canvas'

const store = useProjectStore()
const page = computed(() => store.pages.find(p => p.id === '${page.id}'))
const widgets = computed(() => page.value?.widgets || [])

const pageStyle = computed(() => ({
  width: '${canvas.fitMode === 'vw' ? '100vw' : canvas.width + 'px'}',
  height: '${canvas.fitMode === 'vw' ? '100vh' : canvas.height + 'px'}',
  backgroundColor: '${canvas.backgroundColor}',
  overflow: 'hidden',
}))
</script>`
}

export function generateRouterConfig(project: BigscreenProject): string {
  const pages = [...project.pages].sort((a, b) => a.order - b.order)
  const children = pages.map(p => `      {
        path: '${p.path.replace(/^\//, '')}',
        name: '${toPascal(p.id)}',
        component: () => import('@/pages/${toPascal(p.id)}.vue'),
        meta: { title: '${p.name}', icon: '${p.icon || ''}', order: ${p.order} },
      }`).join(',\n')

  return `import { createRouter, createWebHashHistory } from 'vue-router'
import BigscreenLayout from '@/layouts/BigscreenLayout.vue'

const routes = [
  {
    path: '/',
    component: BigscreenLayout,
    redirect: '${pages[0]?.path || '/home'}',
    children: [
${children}
    ],
  },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
`
}

function toPascal(str: string): string {
  return str.replace(/(^|[-_])(\w)/g, (_, __, c) => c.toUpperCase())
}
