import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'title-02',
  name: '标题栏-图标',
  category: 'decoration',
  icon: 'heading',
  defaultSize: { w: 8, h: 2 },
  minSize: { w: 3, h: 1 },
  component: () => import('./Title02.vue'),
  propsSchema: [
    { key: 'text', label: '标题文字', type: 'string', defaultValue: '实时监控', group: '内容' },
    { key: 'icon', label: '图标', type: 'string', defaultValue: '📊', group: '内容' },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 20, min: 12, max: 48, unit: 'px', group: '样式' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#ffffff', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(0,212,255,0.08)', group: '样式' },
    { key: 'borderColor', label: '边框色', type: 'color', defaultValue: 'rgba(0,212,255,0.3)', group: '样式' },
  ],
  defaultProps: { text: '实时监控', icon: '📊', fontSize: 20, color: '#ffffff', bgColor: 'rgba(0,212,255,0.08)', borderColor: 'rgba(0,212,255,0.3)' },
})
