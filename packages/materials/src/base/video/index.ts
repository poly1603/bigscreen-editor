import { defineMaterial } from '@bigscreen/core'

export default defineMaterial({
  type: 'video',
  name: '视频',
  category: 'base',
  icon: 'play-circle',
  defaultSize: { w: 8, h: 6 },
  minSize: { w: 3, h: 2 },
  component: () => import('./VideoWidget.vue'),
  propsSchema: [
    { key: 'src', label: '视频地址', type: 'string', defaultValue: '', group: '内容' },
    { key: 'poster', label: '封面图', type: 'image', defaultValue: '', group: '内容' },
    { key: 'autoplay', label: '自动播放', type: 'boolean', defaultValue: true, group: '播放' },
    { key: 'loop', label: '循环播放', type: 'boolean', defaultValue: true, group: '播放' },
    { key: 'muted', label: '静音', type: 'boolean', defaultValue: true, group: '播放' },
    { key: 'controls', label: '显示控件', type: 'boolean', defaultValue: false, group: '播放' },
    { key: 'objectFit', label: '填充方式', type: 'select', defaultValue: 'cover', group: '样式',
      options: [{ label: '覆盖', value: 'cover' }, { label: '包含', value: 'contain' }, { label: '拉伸', value: 'fill' }] },
  ],
  defaultProps: { src: '', poster: '', autoplay: true, loop: true, muted: true, controls: false, objectFit: 'cover' },
})
