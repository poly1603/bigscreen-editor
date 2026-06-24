<template>
  <div class="bs-widget-table" :style="wrapperStyle">
    <table :style="tableStyle">
      <thead>
        <tr :style="headerRowStyle">
          <th v-for="col in columns" :key="col.key" :style="headerCellStyle(col)">{{ col.title }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="i" :style="rowStyle(i)">
          <td v-for="col in columns" :key="col.key" :style="cellStyle">{{ row[col.key] }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any>; data?: any }>()

const columns = computed(() => {
  try { return typeof props.config.columns === 'string' ? JSON.parse(props.config.columns) : (props.config.columns || []) }
  catch { return [] }
})

const defaultRows = [
  { name: '服务器A', value: '98.5%', status: '正常' },
  { name: '服务器B', value: '87.2%', status: '告警' },
  { name: '服务器C', value: '99.1%', status: '正常' },
  { name: '服务器D', value: '76.8%', status: '异常' },
  { name: '服务器E', value: '95.3%', status: '正常' },
]

const rows = computed(() => props.data?.rows || defaultRows)

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', overflow: 'hidden',
}))

const tableStyle = computed(() => ({
  width: '100%', borderCollapse: 'collapse' as const, fontSize: `${props.config.fontSize}px`,
}))

const headerRowStyle = computed(() => ({
  background: props.config.headerBg, color: props.config.headerColor,
}))

const headerCellStyle = (col: any) => ({
  padding: '8px 12px', textAlign: 'left' as const, fontWeight: '600',
  borderBottom: `1px solid ${props.config.borderColor}`,
  width: col.width ? `${col.width}px` : undefined,
})

const cellStyle = computed(() => ({
  padding: '8px 12px', borderBottom: `1px solid ${props.config.borderColor}`,
  color: 'var(--bs-text-primary, #fff)',
}))

const rowStyle = (i: number) => ({
  background: props.config.stripe && i % 2 === 1 ? 'rgba(255,255,255,0.03)' : 'transparent',
  height: `${props.config.rowHeight}px`,
})
</script>
