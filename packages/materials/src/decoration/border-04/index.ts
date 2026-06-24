import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'border-04', name: '扫描边框', category: 'decoration', icon: 'square',
  defaultSize: { w: 6, h: 4 }, minSize: { w: 2, h: 2 },
  component: () => import('./Border04.vue'),
  propsSchema: [
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'speed', label: '速度', type: 'number', defaultValue: 3, min: 1, max: 10, group: '动画' },
    { key: 'borderRadius', label: '圆角', type: 'number', defaultValue: 8, min: 0, max: 50, unit: 'px', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(0,212,255,0.03)', group: '样式' },
  ],
  defaultProps: { color: '#00d4ff', speed: 3, borderRadius: 8, bgColor: 'rgba(0,212,255,0.03)' },
})
