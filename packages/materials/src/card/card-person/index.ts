import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'card-person', name: '人员卡片', category: 'card', icon: 'user',
  defaultSize: { w: 4, h: 3 }, minSize: { w: 3, h: 2 },
  component: () => import('./CardPerson.vue'),
  propsSchema: [
    { key: 'avatar', label: '头像', type: 'string', defaultValue: '👤', group: '内容' },
    { key: 'name', label: '姓名', type: 'string', defaultValue: '李明', group: '内容' },
    { key: 'role', label: '角色', type: 'string', defaultValue: '项目经理', group: '内容' },
    { key: 'department', label: '部门', type: 'string', defaultValue: '技术部', group: '内容' },
    { key: 'status', label: '状态', type: 'select', defaultValue: 'online', group: '内容',
      options: [{ label: '在线', value: 'online' }, { label: '忙碌', value: 'busy' }, { label: '离线', value: 'offline' }] },
    { key: 'color', label: '主色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
  ],
  defaultProps: { avatar: '👤', name: '李明', role: '项目经理', department: '技术部', status: 'online', color: '#00d4ff' },
})
