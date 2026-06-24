import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'table',
  name: '数据表格',
  category: 'data',
  icon: 'table',
  defaultSize: { w: 12, h: 8 },
  minSize: { w: 4, h: 3 },
  component: () => import('./TableWidget.vue'),
  propsSchema: [
    { key: 'columns', label: '列配置', type: 'json', defaultValue: [
      { key: 'name', title: '名称', width: 120 },
      { key: 'value', title: '数值', width: 100 },
      { key: 'status', title: '状态', width: 80 },
    ], group: '数据' },
    { key: 'stripe', label: '斑马纹', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'headerBg', label: '表头背景', type: 'color', defaultValue: 'rgba(0,212,255,0.1)', group: '样式' },
    { key: 'headerColor', label: '表头颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'rowHeight', label: '行高', type: 'number', defaultValue: 40, min: 24, max: 80, unit: 'px', group: '样式' },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 13, min: 10, max: 20, unit: 'px', group: '样式' },
    { key: 'scroll', label: '自动滚动', type: 'boolean', defaultValue: true, group: '动画' },
    { key: 'scrollSpeed', label: '滚动速度', type: 'number', defaultValue: 30, min: 5, max: 100, group: '动画',
      visibleWhen: { key: 'scroll', operator: 'eq', value: true } },
    { key: 'borderColor', label: '边框色', type: 'color', defaultValue: 'rgba(0,212,255,0.15)', group: '样式' },
  ],
  dataSchema: [{ field: 'rows', label: '表格数据', type: 'array', required: true }],
  defaultProps: {
    stripe: true, headerBg: 'rgba(0,212,255,0.1)', headerColor: '#00d4ff',
    rowHeight: 40, fontSize: 13, scroll: true, scrollSpeed: 30, borderColor: 'rgba(0,212,255,0.15)',
  },
})
