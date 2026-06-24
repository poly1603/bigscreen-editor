import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'percentage-bar', name: '百分比柱', category: 'data', icon: 'bar-chart',
  defaultSize: { w: 8, h: 4 }, minSize: { w: 4, h: 2 },
  component: () => import('./PercentageBar.vue'),
  propsSchema: [
    { key: 'items', label: '数据项', type: 'json', defaultValue: [
      { label: 'Chrome', value: 45, color: '#00d4ff' },
      { label: 'Firefox', value: 25, color: '#00ff88' },
      { label: 'Safari', value: 18, color: '#ffb800' },
      { label: 'Edge', value: 12, color: '#a855f7' },
    ], group: '数据' },
    { key: 'barHeight', label: '柱高', type: 'number', defaultValue: 24, min: 8, max: 60, unit: 'px', group: '样式' },
    { key: 'showLabel', label: '显示标签', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'showPercent', label: '显示百分比', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'animate', label: '动画', type: 'boolean', defaultValue: true, group: '动画' },
  ],
  defaultProps: { barHeight: 24, showLabel: true, showPercent: true, animate: true },
})
