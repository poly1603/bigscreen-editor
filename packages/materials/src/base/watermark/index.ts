import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'watermark', name: '水印', category: 'base', icon: 'droplet',
  defaultSize: { w: 6, h: 4 }, minSize: { w: 2, h: 2 },
  component: () => import('./WatermarkWidget.vue'),
  propsSchema: [
    { key: 'text', label: '水印文字', type: 'string', defaultValue: 'CONFIDENTIAL', group: '内容' },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 24, min: 10, max: 60, unit: 'px', group: '样式' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: 'rgba(255,255,255,0.08)', group: '样式' },
    { key: 'rotate', label: '角度', type: 'number', defaultValue: -30, min: -90, max: 90, unit: 'deg', group: '样式' },
    { key: 'density', label: '密度', type: 'select', defaultValue: 'normal', group: '样式',
      options: [{ label: '稀疏', value: 'sparse' }, { label: '正常', value: 'normal' }, { label: '密集', value: 'dense' }] },
  ],
  defaultProps: { text: 'CONFIDENTIAL', fontSize: 24, color: 'rgba(255,255,255,0.08)', rotate: -30, density: 'normal' },
})
