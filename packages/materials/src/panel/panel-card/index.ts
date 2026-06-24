import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'panel-card',
  name: '卡片面板',
  category: 'panel',
  icon: 'credit-card',
  defaultSize: { w: 6, h: 4 },
  minSize: { w: 3, h: 2 },
  component: () => import('./PanelCard.vue'),
  propsSchema: [
    { key: 'title', label: '标题', type: 'string', defaultValue: '卡片标题', group: '内容' },
    { key: 'icon', label: '图标', type: 'string', defaultValue: '📋', group: '内容' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(10,35,66,0.75)', group: '样式' },
    { key: 'borderColor', label: '边框色', type: 'color', defaultValue: 'rgba(0,212,255,0.2)', group: '样式' },
    { key: 'shadowColor', label: '阴影色', type: 'color', defaultValue: 'rgba(0,0,0,0.2)', group: '样式' },
    { key: 'borderRadius', label: '圆角', type: 'number', defaultValue: 12, min: 0, max: 50, unit: 'px', group: '样式' },
  ],
  defaultProps: { title: '卡片标题', icon: '📋', bgColor: 'rgba(10,35,66,0.75)', borderColor: 'rgba(0,212,255,0.2)', shadowColor: 'rgba(0,0,0,0.2)', borderRadius: 12 },
})
