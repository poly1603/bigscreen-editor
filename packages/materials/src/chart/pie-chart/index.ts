import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'pie-chart',
  name: '饼图',
  category: 'chart',
  icon: 'pie-chart',
  defaultSize: { w: 6, h: 6 },
  minSize: { w: 3, h: 3 },
  component: () => import('./PieChart.vue'),
  propsSchema: [
    { key: 'variant', label: '类型', type: 'select', defaultValue: 'ring', group: '数据',
      options: [{ label: '环形', value: 'ring' }, { label: '实心', value: 'solid' }, { label: '玫瑰', value: 'rose' }] },
    { key: 'radius', label: '外半径', type: 'slider', defaultValue: 70, min: 30, max: 100, unit: '%', group: '样式' },
    { key: 'innerRadius', label: '内半径', type: 'slider', defaultValue: 50, min: 0, max: 90, unit: '%', group: '样式',
      visibleWhen: { key: 'variant', operator: 'eq', value: 'ring' } },
    { key: 'showLabel', label: '显示标签', type: 'boolean', defaultValue: true, group: '标签' },
    { key: 'showLegend', label: '显示图例', type: 'boolean', defaultValue: true, group: '标签' },
    { key: 'labelPosition', label: '标签位置', type: 'select', defaultValue: 'outside', group: '标签',
      options: [{ label: '外部', value: 'outside' }, { label: '内部', value: 'inside' }],
      visibleWhen: { key: 'showLabel', operator: 'eq', value: true } },
    { key: 'startAngle', label: '起始角度', type: 'number', defaultValue: 90, min: 0, max: 360, unit: 'deg', group: '样式' },
  ],
  dataSchema: [
    { field: 'series', label: '数据', type: 'array', required: true, description: '[{name, value}]' },
  ],
  defaultProps: {
    variant: 'ring', radius: 70, innerRadius: 50, showLabel: true, showLegend: true,
    labelPosition: 'outside', startAngle: 90,
  },
})
