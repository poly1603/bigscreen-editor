import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'ring-progress', name: '环形进度', category: 'data', icon: 'circle',
  defaultSize: { w: 4, h: 5 }, minSize: { w: 2, h: 2 },
  component: () => import('./RingProgress.vue'),
  propsSchema: [
    { key: 'value', label: '进度值', type: 'number', defaultValue: 75, min: 0, max: 100, group: '数据' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'bgColor', label: '轨道色', type: 'color', defaultValue: 'rgba(255,255,255,0.08)', group: '样式' },
    { key: 'lineWidth', label: '线宽', type: 'number', defaultValue: 8, min: 2, max: 30, unit: 'px', group: '样式' },
    { key: 'showText', label: '显示文字', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'label', label: '标签', type: 'string', defaultValue: '完成率', group: '内容' },
  ],
  dataSchema: [{ field: 'value', label: '进度值', type: 'number' }],
  defaultProps: { value: 75, color: '#00d4ff', bgColor: 'rgba(255,255,255,0.08)', lineWidth: 8, showText: true, label: '完成率' },
})
