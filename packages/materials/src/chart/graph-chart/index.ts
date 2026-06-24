import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'graph-chart', name: '关系图', category: 'chart', icon: 'share-2',
  defaultSize: { w: 8, h: 8 }, minSize: { w: 4, h: 4 },
  component: () => import('./GraphChart.vue'),
  propsSchema: [
    { key: 'layout', label: '布局', type: 'select', defaultValue: 'force', group: '布局',
      options: [{ label: '力引导', value: 'force' }, { label: '圆形', value: 'circular' }] },
    { key: 'symbolSize', label: '节点大小', type: 'number', defaultValue: 30, min: 5, max: 80, group: '样式' },
    { key: 'color', label: '节点颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'showLabel', label: '显示标签', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'repulsion', label: '斥力', type: 'number', defaultValue: 200, min: 50, max: 1000, group: '布局',
      visibleWhen: { key: 'layout', operator: 'eq', value: 'force' } },
  ],
  dataSchema: [
    { field: 'nodes', label: '节点', type: 'array', required: true, description: '[{name, value}]' },
    { field: 'links', label: '连线', type: 'array', required: true, description: '[{source, target}]' },
  ],
  defaultProps: { layout: 'force', symbolSize: 30, color: '#00d4ff', showLabel: true, repulsion: 200 },
})
