import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'spacer', name: '占位符', category: 'base', icon: 'maximize',
  defaultSize: { w: 6, h: 2 }, minSize: { w: 1, h: 1 },
  component: () => import('./SpacerWidget.vue'),
  propsSchema: [
    { key: 'showBorder', label: '显示边框', type: 'boolean', defaultValue: true, group: '样式' },
  ],
  defaultProps: { showBorder: true },
})
