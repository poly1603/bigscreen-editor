import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'tab-switch',
  name: 'Tab切换器',
  category: 'interact',
  icon: 'toggle-left',
  defaultSize: { w: 8, h: 2 },
  minSize: { w: 3, h: 1 },
  component: () => import('./TabSwitch.vue'),
  propsSchema: [
    { key: 'items', label: '选项', type: 'json', defaultValue: [
      { label: '今日', value: 'today' }, { label: '本周', value: 'week' }, { label: '本月', value: 'month' },
    ], group: '内容' },
    { key: 'activeIndex', label: '默认选中', type: 'number', defaultValue: 0, min: 0, max: 10, group: '内容' },
    { key: 'activeColor', label: '激活色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(0,212,255,0.08)', group: '样式' },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 14, min: 10, max: 24, unit: 'px', group: '样式' },
    { key: 'borderRadius', label: '圆角', type: 'number', defaultValue: 6, min: 0, max: 30, unit: 'px', group: '样式' },
  ],
  defaultProps: { activeIndex: 0, activeColor: '#00d4ff', bgColor: 'rgba(0,212,255,0.08)', fontSize: 14, borderRadius: 6 },
})
