import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'button',
  name: '按钮',
  category: 'interact',
  icon: 'mouse-pointer',
  defaultSize: { w: 3, h: 1 },
  minSize: { w: 2, h: 1 },
  component: () => import('./ButtonWidget.vue'),
  propsSchema: [
    { key: 'text', label: '按钮文字', type: 'string', defaultValue: '查询', group: '内容' },
    { key: 'type', label: '类型', type: 'select', defaultValue: 'primary', group: '样式',
      options: [{ label: '主要', value: 'primary' }, { label: '次要', value: 'default' }, { label: '危险', value: 'danger' }] },
    { key: 'size', label: '大小', type: 'select', defaultValue: 'medium', group: '样式',
      options: [{ label: '小', value: 'small' }, { label: '中', value: 'medium' }, { label: '大', value: 'large' }] },
    { key: 'icon', label: '图标', type: 'string', defaultValue: '', group: '内容' },
    { key: 'block', label: '块级', type: 'boolean', defaultValue: false, group: '布局' },
  ],
  defaultProps: { text: '查询', type: 'primary', size: 'medium', icon: '', block: false },
})
