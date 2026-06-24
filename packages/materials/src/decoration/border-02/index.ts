import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'border-02',
  name: '角标边框',
  category: 'decoration',
  icon: 'square',
  defaultSize: { w: 6, h: 4 },
  minSize: { w: 2, h: 2 },
  component: () => import('./Border02.vue'),
  propsSchema: [
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'cornerSize', label: '角标大小', type: 'number', defaultValue: 16, min: 4, max: 40, unit: 'px', group: '样式' },
    { key: 'borderWidth', label: '线宽', type: 'number', defaultValue: 2, min: 1, max: 6, unit: 'px', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(0,212,255,0.03)', group: '样式' },
  ],
  defaultProps: { color: '#00d4ff', cornerSize: 16, borderWidth: 2, bgColor: 'rgba(0,212,255,0.03)' },
})
