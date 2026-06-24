import { defineMaterial } from '@bigscreen/core'
export default defineMaterial({
  type: 'card-weather', name: '天气卡片', category: 'card', icon: 'cloud',
  defaultSize: { w: 4, h: 4 }, minSize: { w: 3, h: 3 },
  component: () => import('./CardWeather.vue'),
  propsSchema: [
    { key: 'city', label: '城市', type: 'string', defaultValue: '北京', group: '内容' },
    { key: 'temp', label: '温度', type: 'number', defaultValue: 26, group: '内容' },
    { key: 'weather', label: '天气', type: 'select', defaultValue: 'sunny', group: '内容',
      options: [{ label: '晴', value: 'sunny' }, { label: '多云', value: 'cloudy' }, { label: '雨', value: 'rainy' }, { label: '雪', value: 'snowy' }] },
    { key: 'humidity', label: '湿度', type: 'number', defaultValue: 65, min: 0, max: 100, group: '内容' },
    { key: 'wind', label: '风力', type: 'string', defaultValue: '东北风3级', group: '内容' },
  ],
  defaultProps: { city: '北京', temp: 26, weather: 'sunny', humidity: 65, wind: '东北风3级' },
})
