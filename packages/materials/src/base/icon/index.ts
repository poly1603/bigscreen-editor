import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'icon',
  name: '图标',
  category: 'base',
  icon: 'star',
  defaultSize: { w: 2, h: 2 },
  minSize: { w: 1, h: 1 },
  component: () => import('./IconWidget.vue'),
  propsSchema: [
    { key: 'icon', label: '图标', type: 'string', defaultValue: '⭐', group: '内容' },
    { key: 'size', label: '大小', type: 'number', defaultValue: 32, min: 8, max: 200, unit: 'px', group: '样式' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'rotate', label: '旋转', type: 'number', defaultValue: 0, min: 0, max: 360, unit: 'deg', group: '样式' },
    { key: 'spin', label: '旋转动画', type: 'boolean', defaultValue: false, group: '动画' },
    { key: 'pulse', label: '脉冲动画', type: 'boolean', defaultValue: false, group: '动画' },
  ],
  defaultProps: { icon: '⭐', size: 32, color: '#00d4ff', rotate: 0, spin: false, pulse: false },
})
