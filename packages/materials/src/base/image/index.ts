import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'image',
  name: '图片',
  category: 'base',
  icon: 'image',
  defaultSize: { w: 6, h: 4 },
  minSize: { w: 2, h: 2 },
  component: () => import('./ImageWidget.vue'),
  propsSchema: [
    { key: 'src', label: '图片地址', type: 'image', defaultValue: '', group: '内容' },
    { key: 'fit', label: '填充方式', type: 'select', defaultValue: 'cover', group: '样式',
      options: [
        { label: '覆盖', value: 'cover' }, { label: '包含', value: 'contain' },
        { label: '拉伸', value: 'fill' }, { label: '原始', value: 'none' },
      ] },
    { key: 'borderRadius', label: '圆角', type: 'number', defaultValue: 0, min: 0, max: 100, unit: 'px', group: '样式' },
    { key: 'opacity', label: '透明度', type: 'slider', defaultValue: 1, min: 0, max: 1, step: 0.01, group: '样式' },
    { key: 'filter', label: '滤镜', type: 'select', defaultValue: 'none', group: '效果',
      options: [
        { label: '无', value: 'none' }, { label: '灰度', value: 'grayscale(100%)' },
        { label: '模糊', value: 'blur(2px)' }, { label: '亮度', value: 'brightness(1.2)' },
      ] },
  ],
  defaultProps: { src: '', fit: 'cover', borderRadius: 0, opacity: 1, filter: 'none' },
})
