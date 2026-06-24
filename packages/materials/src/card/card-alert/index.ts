import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'card-alert',
  name: '告警卡片',
  category: 'card',
  icon: 'alert-triangle',
  defaultSize: { w: 6, h: 3 },
  minSize: { w: 3, h: 2 },
  component: () => import('./CardAlert.vue'),
  propsSchema: [
    { key: 'level', label: '告警级别', type: 'select', defaultValue: 'warning', group: '内容',
      options: [{ label: '紧急', value: 'critical' }, { label: '警告', value: 'warning' }, { label: '提示', value: 'info' }] },
    { key: 'title', label: '标题', type: 'string', defaultValue: 'CPU 使用率过高', group: '内容' },
    { key: 'desc', label: '描述', type: 'string', defaultValue: '服务器 A 的 CPU 使用率已达 95%', group: '内容' },
    { key: 'time', label: '时间', type: 'string', defaultValue: '2 分钟前', group: '内容' },
    { key: 'status', label: '状态', type: 'select', defaultValue: 'active', group: '内容',
      options: [{ label: '活跃', value: 'active' }, { label: '已处理', value: 'resolved' }, { label: '已忽略', value: 'ignored' }] },
  ],
  defaultProps: { level: 'warning', title: 'CPU 使用率过高', desc: '服务器 A 的 CPU 使用率已达 95%', time: '2 分钟前', status: 'active' },
})
