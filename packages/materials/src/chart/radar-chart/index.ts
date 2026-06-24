import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'radar-chart',
  name: '雷达图',
  category: 'chart',
  icon: 'radar',
  defaultSize: { w: 6, h: 6 },
  minSize: { w: 3, h: 3 },
  component: () => import('./RadarChart.vue'),
  propsSchema: [
    { key: 'indicators', label: '指标', type: 'json', defaultValue: [
      { name: '销售', max: 100 }, { name: '管理', max: 100 }, { name: '技术', max: 100 },
      { name: '客服', max: 100 }, { name: '研发', max: 100 },
    ], group: '数据' },
    { key: 'shape', label: '形状', type: 'select', defaultValue: 'polygon', group: '样式',
      options: [{ label: '多边形', value: 'polygon' }, { label: '圆形', value: 'circle' }] },
    { key: 'color', label: '填充色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'fillOpacity', label: '填充透明度', type: 'slider', defaultValue: 0.3, min: 0, max: 1, step: 0.05, group: '样式' },
    { key: 'showSplitLine', label: '分割线', type: 'boolean', defaultValue: true, group: '样式' },
  ],
  dataSchema: [{ field: 'series', label: '数据', type: 'array', required: true }],
  defaultProps: { shape: 'polygon', color: '#00d4ff', fillOpacity: 0.3, showSplitLine: true },
})
