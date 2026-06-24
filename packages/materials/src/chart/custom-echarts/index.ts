import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'custom-echarts',
  name: '自定义ECharts',
  category: 'chart',
  icon: 'code',
  defaultSize: { w: 8, h: 6 },
  minSize: { w: 3, h: 2 },
  component: () => import('./CustomEcharts.vue'),
  propsSchema: [
    { key: 'option', label: 'ECharts Option', type: 'code', language: 'json',
      defaultValue: JSON.stringify({
        xAxis: { type: 'category', data: ['A', 'B', 'C', 'D'] },
        yAxis: { type: 'value' },
        series: [{ type: 'bar', data: [10, 20, 30, 40] }],
      }, null, 2),
      group: '配置',
    },
    { key: 'theme', label: '主题', type: 'select', defaultValue: '', group: '配置',
      options: [{ label: '默认', value: '' }, { label: '暗黑', value: 'dark' }] },
  ],
  defaultProps: { option: '{}', theme: '' },
})
