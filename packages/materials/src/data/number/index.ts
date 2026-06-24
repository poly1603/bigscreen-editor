import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'number',
  name: '数字翻牌器',
  category: 'data',
  icon: 'hash',
  defaultSize: { w: 6, h: 3 },
  minSize: { w: 3, h: 2 },
  component: () => import('./NumberWidget.vue'),
  propsSchema: [
    { key: 'value', label: '数值', type: 'number', defaultValue: 123456, group: '数据' },
    { key: 'prefix', label: '前缀', type: 'string', defaultValue: '', group: '内容' },
    { key: 'suffix', label: '后缀', type: 'string', defaultValue: '', group: '内容' },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 48, min: 16, max: 120, unit: 'px', group: '样式' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'decimals', label: '小数位', type: 'number', defaultValue: 0, min: 0, max: 4, group: '数据' },
    { key: 'separator', label: '千分符', type: 'boolean', defaultValue: true, group: '数据' },
    { key: 'animate', label: '滚动动画', type: 'boolean', defaultValue: true, group: '动画' },
    { key: 'duration', label: '动画时长', type: 'number', defaultValue: 2000, min: 500, max: 5000, unit: 'ms', group: '动画' },
  ],
  dataSchema: [{ field: 'value', label: '数值', type: 'number', required: true }],
  defaultProps: { value: 123456, prefix: '', suffix: '', fontSize: 48, color: '#00d4ff', decimals: 0, separator: true, animate: true, duration: 2000 },
})
