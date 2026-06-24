import type { RollupOptions } from 'rollup'
import typescript from '@rollup/plugin-typescript'
import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import { terser } from 'rollup-plugin-terser'
import dts from 'rollup-plugin-dts'

const external = [
  'vue', 'pinia', 'vue-router',
  'echarts', 'echarts/core', 'echarts/charts', 'echarts/components', 'echarts/renderers',
  'echarts-gl', 'gsap',
  'gridstack', 'gridstack/dist/gridstack-static.js',
  '@vueuse/core', 'lodash-es', 'dayjs', 'lottie-web', 'nanoid',
  'file-saver', 'jszip',
  /^@bigscreen\//,
]

const globals: Record<string, string> = {
  vue: 'Vue',
  pinia: 'Pinia',
  'vue-router': 'VueRouter',
  echarts: 'echarts',
  gsap: 'gsap',
  gridstack: 'GridStack',
}

export function createPackageConfig(name: string, input = 'src/index.ts'): RollupOptions[] {
  return [
    {
      input,
      output: [
        { file: `dist/${name}.esm.js`, format: 'esm', sourcemap: true },
        { file: `dist/${name}.cjs.js`, format: 'cjs', sourcemap: true },
      ],
      external,
      plugins: [
        resolve(),
        commonjs(),
        typescript({ tsconfig: './tsconfig.json', declaration: false }),
        terser(),
      ],
    },
    {
      input,
      output: { file: `dist/${name}.d.ts`, format: 'esm' },
      external,
      plugins: [dts({ tsconfig: './tsconfig.json' })],
    },
  ]
}
