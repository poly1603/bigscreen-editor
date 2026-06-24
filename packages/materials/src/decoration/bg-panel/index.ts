import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'bg-panel',
  name: '面板背景',
  category: 'decoration',
  icon: 'layout',
  defaultSize: { w: 8, h: 6 },
  minSize: { w: 2, h: 2 },
  component: () => import('./BgPanel.vue'),
  propsSchema: [
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'rgba(6,30,61,0.85)', group: '样式' },
    { key: 'borderColor', label: '边框色', type: 'color', defaultValue: 'rgba(0,212,255,0.2)', group: '样式' },
    { key: 'borderWidth', label: '边框宽度', type: 'number', defaultValue: 1, min: 0, max: 6, unit: 'px', group: '样式' },
    { key: 'borderRadius', label: '圆角', type: 'number', defaultValue: 8, min: 0, max: 50, unit: 'px', group: '样式' },
    { key: 'blur', label: '模糊', type: 'number', defaultValue: 0, min: 0, max: 20, unit: 'px', group: '效果' },
    { key: 'glowColor', label: '发光色', type: 'color', defaultValue: 'transparent', group: '效果' },
  ],
  defaultProps: { bgColor: 'rgba(6,30,61,0.85)', borderColor: 'rgba(0,212,255,0.2)', borderWidth: 1, borderRadius: 8, blur: 0, glowColor: 'transparent' },
})
