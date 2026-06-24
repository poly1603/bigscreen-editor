import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'panel-tabs',
  name: 'Tab面板',
  category: 'panel',
  icon: 'layers',
  defaultSize: { w: 8, h: 6 },
  minSize: { w: 3, h: 3 },
  component: () => import('./PanelTabs.vue'),
  propsSchema: [
    { key: 'tabs', label: 'Tab项', type: 'json', defaultValue: [
      { label: '选项一', id: 'tab1' }, { label: '选项二', id: 'tab2' }, { label: '选项三', id: 'tab3' },
    ], group: '内容' },
    { key: 'activeIndex', label: '激活项', type: 'number', defaultValue: 0, min: 0, max: 10, group: '内容' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(6,30,61,0.85)', group: '样式' },
    { key: 'activeColor', label: '激活色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'borderColor', label: '边框色', type: 'color', defaultValue: 'rgba(0,212,255,0.2)', group: '样式' },
  ],
  defaultProps: { activeIndex: 0, bgColor: 'rgba(6,30,61,0.85)', activeColor: '#00d4ff', borderColor: 'rgba(0,212,255,0.2)' },
})
