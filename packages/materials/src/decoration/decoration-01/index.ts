import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'decoration-01',
  name: '装饰条',
  category: 'decoration',
  icon: 'minus',
  defaultSize: { w: 12, h: 1 },
  minSize: { w: 3, h: 1 },
  component: () => import('./Decoration01.vue'),
  propsSchema: [
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'height', label: '高度', type: 'number', defaultValue: 2, min: 1, max: 10, unit: 'px', group: '样式' },
    { key: 'style', label: '样式', type: 'select', defaultValue: 'gradient', group: '样式',
      options: [{ label: '渐变', value: 'gradient' }, { label: '实线', value: 'solid' }, { label: '双线', value: 'double' }] },
    { key: 'animate', label: '扫描动画', type: 'boolean', defaultValue: false, group: '动画' },
  ],
  defaultProps: { color: '#00d4ff', height: 2, style: 'gradient', animate: false },
})
