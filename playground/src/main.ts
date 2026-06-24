import { createBigscreen } from '@bigscreen/editor'

// 一行代码启动大屏编辑系统
// 浏览器中自动加载所有物料、主题、模板，提供完整的可视化编辑能力
createBigscreen('#app', {
  canvas: { width: 1920, height: 1080 },
  theme: 'tech-blue',
  autoSave: true,
}).mount()
