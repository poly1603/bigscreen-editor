import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'bg-particle', name: '粒子背景', category: 'decoration', icon: 'sparkles',
  defaultSize: { w: 12, h: 8 }, minSize: { w: 4, h: 3 },
  component: () => import('./BgParticle.vue'),
  propsSchema: [
    { key: 'count', label: '粒子数量', type: 'number', defaultValue: 30, min: 5, max: 100, group: '样式' },
    { key: 'color', label: '粒子颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'size', label: '粒子大小', type: 'number', defaultValue: 3, min: 1, max: 10, unit: 'px', group: '样式' },
    { key: 'speed', label: '速度', type: 'number', defaultValue: 20, min: 5, max: 60, group: '动画' },
    { key: 'connectLines', label: '连线', type: 'boolean', defaultValue: true, group: '样式' },
  ],
  defaultProps: { count: 30, color: '#00d4ff', size: 3, speed: 20, connectLines: true },
})
