import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'bg-glow',
  name: '发光背景',
  category: 'decoration',
  icon: 'sun',
  defaultSize: { w: 6, h: 6 },
  minSize: { w: 2, h: 2 },
  component: () => import('./BgGlow.vue'),
  propsSchema: [
    { key: 'color', label: '发光色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'size', label: '大小', type: 'slider', defaultValue: 60, min: 10, max: 100, unit: '%', group: '样式' },
    { key: 'opacity', label: '透明度', type: 'slider', defaultValue: 0.15, min: 0, max: 1, step: 0.05, group: '样式' },
    { key: 'animate', label: '呼吸动画', type: 'boolean', defaultValue: true, group: '动画' },
  ],
  defaultProps: { color: '#00d4ff', size: 60, opacity: 0.15, animate: true },
})
