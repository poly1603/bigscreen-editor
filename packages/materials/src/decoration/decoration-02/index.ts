import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'decoration-02', name: '分隔装饰', category: 'decoration', icon: 'minus',
  defaultSize: { w: 8, h: 1 }, minSize: { w: 2, h: 1 },
  component: () => import('./Decoration02.vue'),
  propsSchema: [
    { key: 'style', label: '样式', type: 'select', defaultValue: 'dots', group: '样式',
      options: [{ label: '点状', value: 'dots' }, { label: '菱形', value: 'diamond' }, { label: '波浪', value: 'wave' }] },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'animate', label: '动画', type: 'boolean', defaultValue: false, group: '动画' },
  ],
  defaultProps: { style: 'dots', color: '#00d4ff', animate: false },
})
