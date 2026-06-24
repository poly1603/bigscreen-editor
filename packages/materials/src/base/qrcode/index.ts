import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'qrcode',
  name: '二维码',
  category: 'base',
  icon: 'qr-code',
  defaultSize: { w: 3, h: 5 },
  minSize: { w: 2, h: 2 },
  component: () => import('./QrcodeWidget.vue'),
  propsSchema: [
    { key: 'content', label: '内容', type: 'string', defaultValue: 'https://example.com', group: '内容' },
    { key: 'size', label: '大小', type: 'number', defaultValue: 200, min: 50, max: 500, unit: 'px', group: '样式' },
    { key: 'fgColor', label: '前景色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: '#ffffff', group: '样式' },
  ],
  defaultProps: { content: 'https://example.com', size: 200, fgColor: '#00d4ff', bgColor: '#ffffff' },
})
