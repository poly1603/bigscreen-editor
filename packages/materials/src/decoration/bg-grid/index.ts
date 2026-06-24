import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'bg-grid', name: '网格背景', category: 'decoration', icon: 'grid',
  defaultSize: { w: 12, h: 8 }, minSize: { w: 4, h: 3 },
  component: () => import('./BgGrid.vue'),
  propsSchema: [
    { key: 'gridSize', label: '格子大小', type: 'number', defaultValue: 30, min: 10, max: 100, unit: 'px', group: '样式' },
    { key: 'color', label: '线条颜色', type: 'color', defaultValue: 'rgba(0,212,255,0.1)', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'transparent', group: '样式' },
    { key: 'animate', label: '流动动画', type: 'boolean', defaultValue: false, group: '动画' },
  ],
  defaultProps: { gridSize: 30, color: 'rgba(0,212,255,0.1)', bgColor: 'transparent', animate: false },
})
