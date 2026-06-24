import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'list', name: '滚动列表', category: 'data', icon: 'list',
  defaultSize: { w: 8, h: 6 }, minSize: { w: 3, h: 3 },
  component: () => import('./ListWidget.vue'),
  propsSchema: [
    { key: 'items', label: '列表项', type: 'json', defaultValue: [
      { title: '系统升级通知', time: '10:30', level: 'info' },
      { title: '服务器A告警', time: '10:15', level: 'warning' },
      { title: '数据库备份完成', time: '09:45', level: 'success' },
      { title: '网络异常', time: '09:30', level: 'danger' },
    ], group: '数据' },
    { key: 'scroll', label: '自动滚动', type: 'boolean', defaultValue: true, group: '动画' },
    { key: 'scrollSpeed', label: '滚动速度', type: 'number', defaultValue: 30, min: 5, max: 100, group: '动画',
      visibleWhen: { key: 'scroll', operator: 'eq', value: true } },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 13, min: 10, max: 20, unit: 'px', group: '样式' },
    { key: 'rowHeight', label: '行高', type: 'number', defaultValue: 40, min: 24, max: 80, unit: 'px', group: '样式' },
    { key: 'showTime', label: '显示时间', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'showLevel', label: '显示级别', type: 'boolean', defaultValue: true, group: '样式' },
  ],
  defaultProps: { scroll: true, scrollSpeed: 30, fontSize: 13, rowHeight: 40, showTime: true, showLevel: true },
})
