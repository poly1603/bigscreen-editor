import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'funnel-chart',
  name: '漏斗图',
  category: 'chart',
  icon: 'funnel',
  defaultSize: { w: 6, h: 6 },
  minSize: { w: 3, h: 3 },
  component: () => import('./FunnelChart.vue'),
  propsSchema: [
    { key: 'sort', label: '排序', type: 'select', defaultValue: 'descending', group: '数据',
      options: [{ label: '降序', value: 'descending' }, { label: '升序', value: 'ascending' }] },
    { key: 'gap', label: '间距', type: 'number', defaultValue: 2, min: 0, max: 10, group: '样式' },
    { key: 'showLabel', label: '显示标签', type: 'boolean', defaultValue: true, group: '标签' },
    { key: 'orient', label: '方向', type: 'select', defaultValue: 'vertical', group: '布局',
      options: [{ label: '垂直', value: 'vertical' }, { label: '水平', value: 'horizontal' }] },
  ],
  dataSchema: [{ field: 'series', label: '数据', type: 'array', required: true, description: '[{name, value}]' }],
  defaultProps: { sort: 'descending', gap: 2, showLabel: true, orient: 'vertical' },
})
