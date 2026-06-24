import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'card-device', name: '设备卡片', category: 'card', icon: 'server',
  defaultSize: { w: 4, h: 3 }, minSize: { w: 3, h: 2 },
  component: () => import('./CardDevice.vue'),
  propsSchema: [
    { key: 'name', label: '设备名', type: 'string', defaultValue: '服务器A', group: '内容' },
    { key: 'status', label: '状态', type: 'select', defaultValue: 'online', group: '内容',
      options: [{ label: '在线', value: 'online' }, { label: '离线', value: 'offline' }, { label: '告警', value: 'warning' }] },
    { key: 'cpu', label: 'CPU', type: 'number', defaultValue: 45, min: 0, max: 100, group: '参数' },
    { key: 'memory', label: '内存', type: 'number', defaultValue: 68, min: 0, max: 100, group: '参数' },
    { key: 'disk', label: '磁盘', type: 'number', defaultValue: 52, min: 0, max: 100, group: '参数' },
    { key: 'ip', label: 'IP', type: 'string', defaultValue: '192.168.1.100', group: '内容' },
  ],
  defaultProps: { name: '服务器A', status: 'online', cpu: 45, memory: 68, disk: 52, ip: '192.168.1.100' },
})
