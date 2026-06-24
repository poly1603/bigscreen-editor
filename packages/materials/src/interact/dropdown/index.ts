import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'dropdown', name: '下拉选择', category: 'interact', icon: 'chevron-down',
  defaultSize: { w: 4, h: 1 }, minSize: { w: 2, h: 1 },
  component: () => import('./DropdownWidget.vue'),
  propsSchema: [
    { key: 'options', label: '选项', type: 'json', defaultValue: [
      { label: '全部', value: 'all' }, { label: '北京', value: 'beijing' }, { label: '上海', value: 'shanghai' }, { label: '广州', value: 'guangzhou' },
    ], group: '内容' },
    { key: 'placeholder', label: '占位符', type: 'string', defaultValue: '请选择', group: '内容' },
    { key: 'defaultValue', label: '默认值', type: 'string', defaultValue: 'all', group: '内容' },
    { key: 'color', label: '主色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
  ],
  defaultProps: { placeholder: '请选择', defaultValue: 'all', color: '#00d4ff' },
})
