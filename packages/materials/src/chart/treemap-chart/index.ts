import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'treemap-chart', name: '矩形树图', category: 'chart', icon: 'layout',
  defaultSize: { w: 8, h: 6 }, minSize: { w: 4, h: 3 },
  component: () => import('./TreemapChart.vue'),
  propsSchema: [
    { key: 'showLabel', label: '显示标签', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'borderWidth', label: '边框', type: 'number', defaultValue: 1, min: 0, max: 5, group: '样式' },
  ],
  dataSchema: [{ field: 'series', label: '数据', type: 'array', required: true, description: '[{name, value, children}]' }],
  defaultProps: { showLabel: true, borderWidth: 1 },
})
