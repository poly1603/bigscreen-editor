import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'scatter-chart',
  name: '散点图',
  category: 'chart',
  icon: 'circle',
  defaultSize: { w: 8, h: 6 },
  minSize: { w: 4, h: 3 },
  component: () => import('./ScatterChart.vue'),
  propsSchema: [
    { key: 'symbolSize', label: '点大小', type: 'number', defaultValue: 10, min: 2, max: 50, group: '样式' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'showXAxis', label: '显示X轴', type: 'boolean', defaultValue: true, group: '坐标轴' },
    { key: 'showYAxis', label: '显示Y轴', type: 'boolean', defaultValue: true, group: '坐标轴' },
  ],
  dataSchema: [{ field: 'series', label: '数据', type: 'array', required: true, description: '[[x,y],...]' }],
  defaultProps: { symbolSize: 10, color: '#00d4ff', showXAxis: true, showYAxis: true },
})
