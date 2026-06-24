import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'title-01',
  name: '标题栏-装饰线',
  category: 'decoration',
  icon: 'heading',
  defaultSize: { w: 12, h: 2 },
  minSize: { w: 4, h: 1 },
  component: () => import('./Title01.vue'),
  propsSchema: [
    { key: 'text', label: '标题文字', type: 'string', defaultValue: '数据监控中心', group: '内容' },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 24, min: 12, max: 60, unit: 'px', group: '样式' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#ffffff', group: '样式' },
    { key: 'decoColor', label: '装饰色', type: 'color', defaultValue: '#00d4ff', group: '样式' },
    { key: 'fontWeight', label: '字重', type: 'select', defaultValue: 'bold', group: '样式',
      options: [{ label: '粗体', value: 'bold' }, { label: '常规', value: 'normal' }] },
    { key: 'position', label: '对齐', type: 'select', defaultValue: 'left', group: '布局',
      options: [{ label: '左对齐', value: 'left' }, { label: '居中', value: 'center' }, { label: '右对齐', value: 'right' }] },
  ],
  defaultProps: { text: '数据监控中心', fontSize: 24, color: '#ffffff', decoColor: '#00d4ff', fontWeight: 'bold', position: 'left' },
})
