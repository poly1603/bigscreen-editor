import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'filter-bar', name: '筛选栏', category: 'interact', icon: 'filter',
  defaultSize: { w: 12, h: 1 }, minSize: { w: 4, h: 1 },
  component: () => import('./FilterBar.vue'),
  propsSchema: [
    { key: 'filters', label: '筛选项', type: 'json', defaultValue: [
      { label: '全部', value: 'all' }, { label: '今日', value: 'today' }, { label: '本周', value: 'week' }, { label: '本月', value: 'month' }, { label: '本年', value: 'year' },
    ], group: '内容' },
    { key: 'activeColor', label: '激活色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 13, min: 10, max: 20, unit: 'px', group: '样式' },
  ],
  defaultProps: { activeColor: '#00d4ff', fontSize: 13 },
})
