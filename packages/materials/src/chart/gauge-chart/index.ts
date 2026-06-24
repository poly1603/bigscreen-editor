import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'gauge-chart',
  name: '仪表盘',
  category: 'chart',
  icon: 'gauge',
  defaultSize: { w: 6, h: 6 },
  minSize: { w: 3, h: 3 },
  component: () => import('./GaugeChart.vue'),
  propsSchema: [
    { key: 'value', label: '当前值', type: 'number', defaultValue: 75, group: '数据' },
    { key: 'min', label: '最小值', type: 'number', defaultValue: 0, group: '数据' },
    { key: 'max', label: '最大值', type: 'number', defaultValue: 100, group: '数据' },
    { key: 'unit', label: '单位', type: 'string', defaultValue: '%', group: '数据' },
    { key: 'title', label: '标题', type: 'string', defaultValue: '完成率', group: '内容' },
    { key: 'color', label: '指针颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'ringWidth', label: '环宽', type: 'number', defaultValue: 20, min: 5, max: 60, unit: 'px', group: '样式' },
    { key: 'showSplitLine', label: '刻度线', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'fontSize', label: '数字字号', type: 'number', defaultValue: 28, min: 12, max: 60, unit: 'px', group: '样式' },
  ],
  dataSchema: [
    { field: 'value', label: '当前值', type: 'number', required: true },
  ],
  defaultProps: {
    value: 75, min: 0, max: 100, unit: '%', title: '完成率',
    color: '#00d4ff', ringWidth: 20, showSplitLine: true, fontSize: 28,
  },
})
