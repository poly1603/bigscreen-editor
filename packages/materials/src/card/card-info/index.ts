import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'card-info', name: '信息卡片', category: 'card', icon: 'user',
  defaultSize: { w: 6, h: 4 }, minSize: { w: 3, h: 2 },
  component: () => import('./CardInfo.vue'),
  propsSchema: [
    { key: 'avatar', label: '头像', type: 'string', defaultValue: '👤', group: '内容' },
    { key: 'name', label: '姓名', type: 'string', defaultValue: '张三', group: '内容' },
    { key: 'title', label: '职位', type: 'string', defaultValue: '高级工程师', group: '内容' },
    { key: 'tags', label: '标签', type: 'json', defaultValue: ['在线', '可用'], group: '内容' },
    { key: 'desc', label: '描述', type: 'string', defaultValue: '负责核心系统架构设计', group: '内容' },
    { key: 'color', label: '主色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
  ],
  defaultProps: { avatar: '👤', name: '张三', title: '高级工程师', tags: ['在线', '可用'], desc: '负责核心系统架构设计', color: '#00d4ff' },
})
