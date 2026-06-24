import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'marquee',
  name: '滚动文字',
  category: 'base',
  icon: 'move-right',
  defaultSize: { w: 12, h: 2 },
  minSize: { w: 4, h: 1 },
  component: () => import('./MarqueeWidget.vue'),
  propsSchema: [
    { key: 'content', label: '滚动内容', type: 'textarea', defaultValue: '这是一段滚动文字，可以用来展示公告、通知等信息。', group: '内容' },
    { key: 'speed', label: '速度', type: 'number', defaultValue: 50, min: 10, max: 200, group: '动画' },
    { key: 'direction', label: '方向', type: 'select', defaultValue: 'left', group: '动画',
      options: [{ label: '向左', value: 'left' }, { label: '向右', value: 'right' }] },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 16, min: 10, max: 48, unit: 'px', group: '样式' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#ffffff', group: '样式' },
    { key: 'bgColor', label: '背景色', type: 'color', defaultValue: 'transparent', group: '样式' },
  ],
  defaultProps: { content: '这是一段滚动文字', speed: 50, direction: 'left', fontSize: 16, color: '#ffffff', bgColor: 'transparent' },
})
