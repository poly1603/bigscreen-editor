import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'card-stat',
  name: '统计卡片',
  category: 'card',
  icon: 'credit-card',
  defaultSize: { w: 6, h: 4 },
  minSize: { w: 3, h: 2 },
  component: () => import('./CardStat.vue'),
  propsSchema: [
    { key: 'icon', label: '图标', type: 'string', defaultValue: '📊', group: '内容' },
    { key: 'title', label: '标题', type: 'string', defaultValue: '数据指标', group: '内容' },
    { key: 'value', label: '数值', type: 'string', defaultValue: '12,845', group: '内容' },
    { key: 'desc', label: '描述', type: 'string', defaultValue: '较昨日 +12.5%', group: '内容' },
    { key: 'color', label: '主色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'iconBg', label: '图标背景', type: 'color', defaultValue: 'rgba(0,212,255,0.15)', group: '样式' },
    { key: 'layout', label: '布局', type: 'select', defaultValue: 'horizontal', group: '布局',
      options: [{ label: '水平', value: 'horizontal' }, { label: '垂直', value: 'vertical' }] },
  ],
  defaultProps: { icon: '📊', title: '数据指标', value: '12,845', desc: '较昨日 +12.5%', color: '#00d4ff', iconBg: 'rgba(0,212,255,0.15)', layout: 'horizontal' },
})
