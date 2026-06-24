import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'heatmap-chart', name: '热力图', category: 'chart', icon: 'grid',
  defaultSize: { w: 8, h: 6 }, minSize: { w: 4, h: 3 },
  component: () => import('./HeatmapChart.vue'),
  propsSchema: [
    { key: 'colorMin', label: '最小色', type: 'color', defaultValue: '#0a0e27', group: '样式' },
    { key: 'colorMax', label: '最大色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'showLabel', label: '显示标签', type: 'boolean', defaultValue: true, group: '样式' },
  ],
  dataSchema: [{ field: 'data', label: '数据', type: 'array', required: true, description: '[[x,y,value],...]' }],
  defaultProps: { colorMin: '#0a0e27', colorMax: '#00d4ff', showLabel: true },
})
