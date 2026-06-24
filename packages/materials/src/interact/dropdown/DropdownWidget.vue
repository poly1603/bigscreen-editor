<template>
  <div class="bs-widget-dropdown" :style="wrapperStyle" @click="open = !open">
    <span style="flex:1;">{{ selectedLabel }}</span>
    <span :style="{ transform: open ? 'rotate(180deg)' : 'none', transition: '0.2s' }">▼</span>
    <div v-if="open" class="bs-dropdown-menu" :style="menuStyle">
      <div v-for="opt in options" :key="opt.value" class="bs-dropdown-item"
        :style="{ background: opt.value === selected ? config.color + '20' : 'transparent' }"
        @click.stop="select(opt.value)">
        {{ opt.label }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const open = ref(false)
const selected = ref(props.config.defaultValue || '')
const options = computed(() => { try { return typeof props.config.options === 'string' ? JSON.parse(props.config.options) : (props.config.options || []) } catch { return [] } })
const selectedLabel = computed(() => options.value.find((o: any) => o.value === selected.value)?.label || props.config.placeholder)
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px', background: 'var(--bs-bg-card)', border: '1px solid var(--bs-border-color)', borderRadius: '6px', cursor: 'pointer', position: 'relative' as const, fontSize: '13px' }))
const menuStyle = computed(() => ({ position: 'absolute' as const, top: '100%', left: 0, right: 0, background: '#161b22', border: '1px solid #30363d', borderRadius: '6px', marginTop: '4px', zIndex: 100, overflow: 'hidden' }))
function select(val: string) { selected.value = val; open.value = false }
</script>
