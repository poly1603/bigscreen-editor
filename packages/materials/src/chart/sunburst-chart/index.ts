import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'sunburst-chart', name: '旭日图', category: 'chart', icon: 'sun',
  defaultSize: { w: 8, h: 8 }, minSize: { w: 4, h: 4 },
  component: () => import('./SunburstChart.vue'),
  propsSchema: [
    { key: 'radius', label: '半径', type: 'slider', defaultValue: 80, min: 30, max: 100, unit: '%', group: '样式' },
    { key: 'showLabel', label: '显示标签', type: 'boolean', defaultValue: true, group: '样式' },
  ],
  dataSchema: [{ field: 'series', label: '数据', type: 'array', required: true, description: '[{name, value, children}]' }],
  defaultProps: { radius: 80, showLabel: true },
})
