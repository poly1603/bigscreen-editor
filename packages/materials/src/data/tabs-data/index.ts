import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'tabs-data', name: 'Tab数据', category: 'data', icon: 'layers',
  defaultSize: { w: 8, h: 6 }, minSize: { w: 4, h: 3 },
  component: () => import('./TabsData.vue'),
  propsSchema: [
    { key: 'tabs', label: 'Tab项', type: 'json', defaultValue: [
      { label: '今日', data: { value: 1234, trend: '+12%' } },
      { label: '本周', data: { value: 8567, trend: '+8%' } },
      { label: '本月', data: { value: 32456, trend: '+15%' } },
    ], group: '数据' },
    { key: 'activeColor', label: '激活色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'fontSize', label: '数值字号', type: 'number', defaultValue: 28, min: 16, max: 60, unit: 'px', group: '样式' },
  ],
  defaultProps: { activeColor: '#00d4ff', fontSize: 28 },
})
