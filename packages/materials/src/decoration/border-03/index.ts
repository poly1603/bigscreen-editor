import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'border-03', name: '渐变边框', category: 'decoration', icon: 'square',
  defaultSize: { w: 6, h: 4 }, minSize: { w: 2, h: 2 },
  component: () => import('./Border03.vue'),
  propsSchema: [
    { key: 'color1', label: '起始色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'color2', label: '结束色', type: 'color', defaultValue: '#a855f7', group: '样式' },
    { key: 'borderWidth', label: '宽度', type: 'number', defaultValue: 2, min: 1, max: 6, unit: 'px', group: '样式' },
    { key: 'borderRadius', label: '圆角', type: 'number', defaultValue: 8, min: 0, max: 50, unit: 'px', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(0,212,255,0.03)', group: '样式' },
    { key: 'animate', label: '旋转动画', type: 'boolean', defaultValue: false, group: '动画' },
  ],
  defaultProps: { color1: '#00d4ff', color2: '#a855f7', borderWidth: 2, borderRadius: 8, bgColor: 'rgba(0,212,255,0.03)', animate: false },
})
