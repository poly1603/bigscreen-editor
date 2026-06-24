import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'iframe',
  name: '内嵌页面',
  category: 'base',
  icon: 'globe',
  defaultSize: { w: 8, h: 6 },
  minSize: { w: 2, h: 2 },
  component: () => import('./IframeWidget.vue'),
  propsSchema: [
    { key: 'src', label: 'URL', type: 'string', defaultValue: 'https://www.example.com', group: '内容' },
    { key: 'border', label: '边框', type: 'boolean', defaultValue: false, group: '样式' },
    { key: 'sandbox', label: '沙箱模式', type: 'boolean', defaultValue: true, group: '安全' },
  ],
  defaultProps: { src: 'https://www.example.com', border: false, sandbox: true },
})
