import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'line-chart',
  name: '折线图',
  category: 'chart',
  icon: 'trending-up',
  defaultSize: { w: 8, h: 6 },
  minSize: { w: 4, h: 3 },
  component: () => import('./LineChart.vue'),
  propsSchema: [
    { key: 'smooth', label: '平滑曲线', type: 'boolean', defaultValue: true, group: '数据' },
    { key: 'areaStyle', label: '面积填充', type: 'boolean', defaultValue: false, group: '样式' },
    { key: 'lineWidth', label: '线宽', type: 'number', defaultValue: 2, min: 1, max: 10, unit: 'px', group: '样式' },
    { key: 'color', label: '线条颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'showSymbol', label: '显示节点', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'showAreaGradient', label: '面积渐变', type: 'boolean', defaultValue: true, group: '效果',
      visibleWhen: { key: 'areaStyle', operator: 'eq', value: true } },
    { key: 'showXAxis', label: '显示X轴', type: 'boolean', defaultValue: true, group: '坐标轴' },
    { key: 'showYAxis', label: '显示Y轴', type: 'boolean', defaultValue: true, group: '坐标轴' },
    { key: 'showGrid', label: '显示网格', type: 'boolean', defaultValue: true, group: '坐标轴' },
  ],
  dataSchema: [
    { field: 'xAxis', label: 'X轴数据', type: 'array', required: true },
    { field: 'series', label: '系列数据', type: 'array', required: true },
  ],
  defaultProps: {
    smooth: true, areaStyle: false, lineWidth: 2, color: '#00d4ff',
    showSymbol: true, showAreaGradient: true, showXAxis: true, showYAxis: true, showGrid: true,
  },
})
