import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'divider',
  name: '分隔线',
  category: 'base',
  icon: 'minus',
  defaultSize: { w: 12, h: 1 },
  minSize: { w: 2, h: 1 },
  component: () => import('./DividerWidget.vue'),
  propsSchema: [
    { key: 'direction', label: '方向', type: 'select', defaultValue: 'horizontal', group: '内容',
      options: [{ label: '水平', value: 'horizontal' }, { label: '垂直', value: 'vertical' }] },
    { key: 'style', label: '样式', type: 'select', defaultValue: 'solid', group: '样式',
      options: [{ label: '实线', value: 'solid' }, { label: '虚线', value: 'dashed' }, { label: '点线', value: 'dotted' }] },
    { key: 'color', label: '颜色', type: 'color', defaultValue: 'rgba(0,212,255,0.3)', group: '样式' },
    { key: 'thickness', label: '粗细', type: 'number', defaultValue: 1, min: 1, max: 10, unit: 'px', group: '样式' },
    { key: 'gradient', label: '渐变', type: 'boolean', defaultValue: true, group: '效果' },
  ],
  defaultProps: { direction: 'horizontal', style: 'solid', color: 'rgba(0,212,255,0.3)', thickness: 1, gradient: true },
})
