import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'bar-chart',
  name: '柱状图',
  category: 'chart',
  icon: 'bar-chart',
  defaultSize: { w: 8, h: 6 },
  minSize: { w: 4, h: 3 },
  component: () => import('./BarChart.vue'),
  propsSchema: [
    { key: 'direction', label: '方向', type: 'select', defaultValue: 'vertical', group: '数据',
      options: [{ label: '垂直', value: 'vertical' }, { label: '水平', value: 'horizontal' }] },
    { key: 'barWidth', label: '柱宽', type: 'number', defaultValue: 20, min: 1, max: 100, unit: 'px', group: '数据' },
    { key: 'showLabel', label: '显示数值', type: 'boolean', defaultValue: true, group: '标签' },
    { key: 'labelFontSize', label: '字号', type: 'number', defaultValue: 12, min: 8, max: 24, unit: 'px', group: '标签',
      visibleWhen: { key: 'showLabel', operator: 'eq', value: true } },
    { key: 'color', label: '柱子颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'colorEnd', label: '渐变结束色', type: 'color', defaultValue: 'rgba(0,212,255,0.2)', group: '样式' },
    { key: 'showXAxis', label: '显示X轴', type: 'boolean', defaultValue: true, group: '坐标轴' },
    { key: 'showYAxis', label: '显示Y轴', type: 'boolean', defaultValue: true, group: '坐标轴' },
    { key: 'showGrid', label: '显示网格', type: 'boolean', defaultValue: true, group: '坐标轴' },
    { key: 'showTooltip', label: '悬浮提示', type: 'boolean', defaultValue: true, group: '交互' },
    { key: 'roundBar', label: '圆角柱', type: 'boolean', defaultValue: false, group: '样式' },
    { key: 'stack', label: '堆叠模式', type: 'boolean', defaultValue: false, group: '数据' },
  ],
  dataSchema: [
    { field: 'xAxis', label: 'X轴数据', type: 'array', required: true },
    { field: 'series', label: '系列数据', type: 'array', required: true },
    { field: 'seriesName', label: '系列名称', type: 'string' },
  ],
  defaultProps: {
    direction: 'vertical', barWidth: 20, showLabel: true, labelFontSize: 12,
    color: '#00d4ff', colorEnd: 'rgba(0,212,255,0.2)',
    showXAxis: true, showYAxis: true, showGrid: true, showTooltip: true,
    roundBar: false, stack: false,
  },
})
