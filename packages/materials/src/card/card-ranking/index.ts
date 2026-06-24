import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'card-ranking',
  name: '排名卡片',
  category: 'card',
  icon: 'award',
  defaultSize: { w: 6, h: 3 },
  minSize: { w: 3, h: 2 },
  component: () => import('./CardRanking.vue'),
  propsSchema: [
    { key: 'rank', label: '排名', type: 'number', defaultValue: 1, min: 1, max: 100, group: '内容' },
    { key: 'name', label: '名称', type: 'string', defaultValue: '北京', group: '内容' },
    { key: 'value', label: '数值', type: 'string', defaultValue: '9,823', group: '内容' },
    { key: 'progress', label: '进度', type: 'number', defaultValue: 98, min: 0, max: 100, group: '内容' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'showMedal', label: '显示奖牌', type: 'boolean', defaultValue: true, group: '样式' },
  ],
  defaultProps: { rank: 1, name: '北京', value: '9,823', progress: 98, color: '#00d4ff', showMedal: true },
})
