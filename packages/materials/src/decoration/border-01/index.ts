import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'border-01',
  name: '发光边框',
  category: 'decoration',
  icon: 'square',
  defaultSize: { w: 6, h: 4 },
  minSize: { w: 2, h: 2 },
  component: () => import('./Border01.vue'),
  propsSchema: [
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'borderWidth', label: '边框宽度', type: 'number', defaultValue: 1, min: 1, max: 6, unit: 'px', group: '样式' },
    { key: 'glowSize', label: '发光大小', type: 'number', defaultValue: 10, min: 0, max: 40, unit: 'px', group: '效果' },
    { key: 'glowColor', label: '发光颜色', type: 'color', defaultValue: 'rgba(0,212,255,0.3)', group: '效果' },
    { key: 'cornerRadius', label: '圆角', type: 'number', defaultValue: 4, min: 0, max: 50, unit: 'px', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(0,212,255,0.05)', group: '样式' },
    { key: 'animate', label: '呼吸动画', type: 'boolean', defaultValue: false, group: '动画' },
  ],
  defaultProps: { color: '#00d4ff', borderWidth: 1, glowSize: 10, glowColor: 'rgba(0,212,255,0.3)', cornerRadius: 4, bgColor: 'rgba(0,212,255,0.05)', animate: false },
})
