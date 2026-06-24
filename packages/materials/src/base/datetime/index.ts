import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'datetime',
  name: '日期时间',
  category: 'base',
  icon: 'clock',
  defaultSize: { w: 6, h: 2 },
  minSize: { w: 3, h: 1 },
  component: () => import('./DateTimeWidget.vue'),
  propsSchema: [
    { key: 'format', label: '日期格式', type: 'select', defaultValue: 'YYYY-MM-DD HH:mm:ss', group: '内容',
      options: [
        { label: '年-月-日 时:分:秒', value: 'YYYY-MM-DD HH:mm:ss' },
        { label: '年-月-日 时:分', value: 'YYYY-MM-DD HH:mm' },
        { label: '年-月-日', value: 'YYYY-MM-DD' },
        { label: '时:分:秒', value: 'HH:mm:ss' },
        { label: '星期 年-月-日', value: 'dddd YYYY-MM-DD' },
      ] },
    { key: 'fontSize', label: '字号', type: 'number', defaultValue: 20, min: 10, max: 60, unit: 'px', group: '样式' },
    { key: 'color', label: '颜色', type: 'color', defaultValue: '#ffffff', group: '样式' },
    { key: 'fontFamily', label: '字体', type: 'select', defaultValue: 'number', group: '样式',
      options: [
        { label: '数字字体', value: 'number' }, { label: '常规字体', value: 'normal' },
      ] },
    { key: 'showWeekday', label: '显示星期', type: 'boolean', defaultValue: false, group: '内容' },
  ],
  defaultProps: { format: 'YYYY-MM-DD HH:mm:ss', fontSize: 20, color: '#ffffff', fontFamily: 'number', showWeekday: false },
})
