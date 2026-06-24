import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'search-box', name: '搜索框', category: 'interact', icon: 'search',
  defaultSize: { w: 6, h: 1 }, minSize: { w: 3, h: 1 },
  component: () => import('./SearchBox.vue'),
  propsSchema: [
    { key: 'placeholder', label: '占位符', type: 'string', defaultValue: '搜索...', group: '内容' },
    { key: 'color', label: '主色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'showButton', label: '搜索按钮', type: 'boolean', defaultValue: true, group: '样式' },
    { key: 'buttonText', label: '按钮文字', type: 'string', defaultValue: '搜索', group: '内容',
      visibleWhen: { key: 'showButton', operator: 'eq', value: true } },
  ],
  defaultProps: { placeholder: '搜索...', color: '#00d4ff', showButton: true, buttonText: '搜索' },
})
