import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'sankey-chart', name: '桑基图', category: 'chart', icon: 'git-branch',
  defaultSize: { w: 10, h: 6 }, minSize: { w: 5, h: 3 },
  component: () => import('./SankeyChart.vue'),
  propsSchema: [
    { key: 'orient', label: '方向', type: 'select', defaultValue: 'horizontal', group: '布局',
      options: [{ label: '水平', value: 'horizontal' }, { label: '垂直', value: 'vertical' }] },
    { key: 'nodeWidth', label: '节点宽度', type: 'number', defaultValue: 20, min: 5, max: 50, group: '样式' },
    { key: 'nodeGap', label: '节点间距', type: 'number', defaultValue: 8, min: 0, max: 30, group: '样式' },
  ],
  dataSchema: [
    { field: 'nodes', label: '节点', type: 'array', required: true, description: '[{name}]' },
    { field: 'links', label: '连线', type: 'array', required: true, description: '[{source, target, value}]' },
  ],
  defaultProps: { orient: 'horizontal', nodeWidth: 20, nodeGap: 8 },
})
