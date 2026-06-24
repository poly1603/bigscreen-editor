import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'card-mini-chart', name: '迷你图表卡', category: 'card', icon: 'activity',
  defaultSize: { w: 6, h: 4 }, minSize: { w: 3, h: 2 },
  component: () => import('./CardMiniChart.vue'),
  propsSchema: [
    { key: 'title', label: '标题', type: 'string', defaultValue: '访问趋势', group: '内容' },
    { key: 'value', label: '数值', type: 'string', defaultValue: '12,845', group: '内容' },
    { key: 'trend', label: '趋势', type: 'select', defaultValue: 'up', group: '内容',
      options: [{ label: '上升', value: 'up' }, { label: '下降', value: 'down' }] },
    { key: 'trendValue', label: '趋势值', type: 'string', defaultValue: '+12.5%', group: '内容' },
    { key: 'chartData', label: '图表数据', type: 'json', defaultValue: [30, 45, 35, 55, 48, 62, 58], group: '数据' },
    { key: 'chartType', label: '图表类型', type: 'select', defaultValue: 'line', group: '样式',
      options: [{ label: '折线', value: 'line' }, { label: '柱状', value: 'bar' }] },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
  ],
  defaultProps: { title: '访问趋势', value: '12,845', trend: 'up', trendValue: '+12.5%', chartData: [30,45,35,55,48,62,58], chartType: 'line', color: '#00d4ff' },
})
