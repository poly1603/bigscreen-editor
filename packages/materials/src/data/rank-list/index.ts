import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'rank-list',
  name: '排行榜',
  category: 'data',
  icon: 'list-ordered',
  defaultSize: { w: 6, h: 8 },
  minSize: { w: 3, h: 4 },
  component: () => import('./RankList.vue'),
  propsSchema: [
    { key: 'rows', label: '行数', type: 'number', defaultValue: 5, min: 1, max: 20, group: '数据' },
    { key: 'showMedal', label: '显示奖牌', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'showProgress', label: '显示进度条', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'progressColor', label: '进度条颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 14, min: 10, max: 24, unit: 'px', group: '样式' },
    { key: 'rowHeight', label: '行高', type: 'number', defaultValue: 44, min: 28, max: 80, unit: 'px', group: '样式' },
  ],
  dataSchema: [{ field: 'list', label: '排行数据', type: 'array', required: true, description: '[{name, value}]' }],
  defaultProps: { rows: 5, showMedal: true, showProgress: true, progressColor: '#00d4ff', fontSize: 14, rowHeight: 44 },
})
