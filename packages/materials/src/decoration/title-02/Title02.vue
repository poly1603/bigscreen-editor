<template>
  <div class="bs-widget-title-02" :style="wrapperStyle">
    <span class="bs-title-icon">{{ config.icon }}</span>
    <span class="bs-title-text" :style="textStyle">{{ config.text }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()
const c = computed(() => props.config)

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: '10px',
  padding: '0 16px', background: c.value.bgColor,
  borderLeft: `3px solid ${c.value.borderColor}`, borderRadius: '0 4px 4px 0',
}))

const textStyle = computed(() => ({
  fontSize: `${c.value.fontSize}px`, color: c.value.color, fontWeight: '600', letterSpacing: '1px',
}))
</script>
