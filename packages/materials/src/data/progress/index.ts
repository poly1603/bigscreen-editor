import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'progress',
  name: '进度条',
  category: 'data',
  icon: 'loader',
  defaultSize: { w: 6, h: 2 },
  minSize: { w: 3, h: 1 },
  component: () => import('./ProgressWidget.vue'),
  propsSchema: [
    { key: 'value', label: '进度值', type: 'number', defaultValue: 65, min: 0, max: 100, group: '数据' },
    { key: 'variant', label: '样式', type: 'select', defaultValue: 'line', group: '样式',
      options: [{ label: '条形', value: 'line' }, { label: '环形', value: 'circle' }] },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(255,255,255,0.1)', group: '样式' },
    { key: 'height', label: '高度', type: 'number', defaultValue: 12, min: 4, max: 40, unit: 'px', group: '样式',
      visibleWhen: { key: 'variant', operator: 'eq', value: 'line' } },
    { key: 'showText', label: '显示文字', type: 'boolean', defaultValue: true, group: '内容' },
    { key: 'round', label: '圆角', type: 'boolean', defaultValue: true, group: '样式' },
  ],
  dataSchema: [{ field: 'value', label: '进度值', type: 'number' }],
  defaultProps: { value: 65, variant: 'line', color: '#00d4ff', bgColor: 'rgba(255,255,255,0.1)', height: 12, showText: true, round: true },
})
