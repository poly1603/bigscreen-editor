import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'comparison-bar', name: '对比条形图', category: 'data', icon: 'bar-chart-2',
  defaultSize: { w: 8, h: 6 }, minSize: { w: 4, h: 3 },
  component: () => import('./ComparisonBar.vue'),
  propsSchema: [
    { key: 'items', label: '数据', type: 'json', defaultValue: [
      { label: '北京', left: 85, right: 72 },
      { label: '上海', left: 78, right: 65 },
      { label: '广州', left: 65, right: 58 },
      { label: '深圳', left: 60, right: 52 },
    ], group: '数据' },
    { key: 'leftColor', label: '左侧颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'rightColor', label: '右侧颜色', type: 'color', defaultValue: '#00ff88', group: '样式' },
    { key: 'leftLabel', label: '左侧标签', type: 'string', defaultValue: '本月', group: '内容' },
    { key: 'rightLabel', label: '右侧标签', type: 'string', defaultValue: '上月', group: '内容' },
    { key: 'barHeight', label: '柱高', type: 'number', defaultValue: 20, min: 8, max: 40, unit: 'px', group: '样式' },
  ],
  defaultProps: { leftColor: '#00d4ff', rightColor: '#00ff88', leftLabel: '本月', rightLabel: '上月', barHeight: 20 },
})
