import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'statistic-card',
  name: '统计卡片',
  category: 'data',
  icon: 'activity',
  defaultSize: { w: 6, h: 4 },
  minSize: { w: 3, h: 2 },
  component: () => import('./StatisticCard.vue'),
  propsSchema: [
    { key: 'title', label: '标题', type: 'string', defaultValue: '总用户数', group: '内容' },
    { key: 'value', label: '数值', type: 'number', defaultValue: 128456, group: '内容' },
    { key: 'prefix', label: '前缀', type: 'string', defaultValue: '', group: '内容' },
    { key: 'suffix', label: '后缀', type: 'string', defaultValue: '人', group: '内容' },
    { key: 'decimals', label: '小数位', type: 'number', defaultValue: 0, min: 0, max: 4, group: '内容' },
    { key: 'trend', label: '趋势', type: 'select', defaultValue: 'up', group: '趋势',
      options: [{ label: '上升', value: 'up' }, { label: '下降', value: 'down' }, { label: '持平', value: 'flat' }] },
    { key: 'trendValue', label: '趋势值', type: 'number', defaultValue: 12.5, group: '趋势' },
    { key: 'icon', label: '图标', type: 'string', defaultValue: '👥', group: '样式' },
    { key: 'valueColor', label: '数值颜色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'titleColor', label: '标题颜色', type: 'color', defaultValue: 'rgba(255,255,255,0.7)', group: '样式' },
    { key: 'valueFontSize', label: '数值字号', type: 'number', defaultValue: 32, min: 16, max: 72, unit: 'px', group: '样式' },
    { key: 'layout', label: '布局', type: 'select', defaultValue: 'vertical', group: '布局',
      options: [{ label: '垂直', value: 'vertical' }, { label: '水平', value: 'horizontal' }] },
  ],
  dataSchema: [
    { field: 'value', label: '数值', type: 'number' },
    { field: 'trendValue', label: '趋势值', type: 'number' },
  ],
  defaultProps: {
    title: '总用户数', value: 128456, prefix: '', suffix: '人', decimals: 0,
    trend: 'up', trendValue: 12.5, icon: '👥', valueColor: '#00d4ff',
    titleColor: 'rgba(255,255,255,0.7)', valueFontSize: 32, layout: 'vertical',
  },
})
