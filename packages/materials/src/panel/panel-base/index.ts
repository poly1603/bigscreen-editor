import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'panel-base',
  name: '基础面板',
  category: 'panel',
  icon: 'square',
  defaultSize: { w: 8, h: 6 },
  minSize: { w: 3, h: 2 },
  component: () => import('./PanelBase.vue'),
  propsSchema: [
    { key: 'title', label: '标题', type: 'string', defaultValue: '面板标题', group: '内容' },
    { key: 'showTitle', label: '显示标题', type: 'boolean', defaultValue: true, group: '内容' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(6,30,61,0.85)', group: '样式' },
    { key: 'borderColor', label: '边框色', type: 'color', defaultValue: 'rgba(0,212,255,0.2)', group: '样式' },
    { key: 'borderRadius', label: '圆角', type: 'number', defaultValue: 8, min: 0, max: 50, unit: 'px', group: '样式' },
    { key: 'titleBg', label: '标题背景', type: 'color', defaultValue: 'rgba(0,212,255,0.08)', group: '样式' },
    { key: 'titleColor', label: '标题颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'padding', label: '内边距', type: 'number', defaultValue: 12, min: 0, max: 40, unit: 'px', group: '样式' },
  ],
  defaultProps: { title: '面板标题', showTitle: true, bgColor: 'rgba(6,30,61,0.85)', borderColor: 'rgba(0,212,255,0.2)', borderRadius: 8, titleBg: 'rgba(0,212,255,0.08)', titleColor: '#00d4ff', padding: 12 },
})
