import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'water-level', name: '水位图', category: 'data', icon: 'droplets',
  defaultSize: { w: 4, h: 6 }, minSize: { w: 2, h: 3 },
  component: () => import('./WaterLevel.vue'),
  propsSchema: [
    { key: 'value', label: '水位', type: 'number', defaultValue: 65, min: 0, max: 100, group: '数据' },
    { key: 'shape', label: '形状', type: 'select', defaultValue: 'circle', group: '样式',
      options: [{ label: '圆形', value: 'circle' }, { label: '矩形', value: 'rect' }] },
    { key: 'color', label: '水色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(0,212,255,0.1)', group: '样式' },
    { key: 'showText', label: '显示文字', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'wave', label: '波浪效果', type: 'boolean', defaultValue: true, group: '动画' },
  ],
  dataSchema: [{ field: 'value', label: '水位值', type: 'number' }],
  defaultProps: { value: 65, shape: 'circle', color: '#00d4ff', bgColor: 'rgba(0,212,255,0.1)', showText: true, wave: true },
})
