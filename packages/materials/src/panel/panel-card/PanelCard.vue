<template>
  <div class="bs-widget-panel-card" :style="wrapperStyle">
    <div class="bs-card-header" :style="headerStyle">
      <span class="bs-card-icon">{{ config.icon }}</span>
      <span class="bs-card-title">{{ config.title }}</span>
    </div>
    <div class="bs-card-body" style="flex:1;padding:12px;overflow:hidden;">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', flexDirection: 'column' as const,
  background: props.config.bgColor, border: `1px solid ${props.config.borderColor}`,
  borderRadius: `${props.config.borderRadius}px`, overflow: 'hidden',
  boxShadow: `0 4px 20px ${props.config.shadowColor}`,
}))

const headerStyle = computed(() => ({
  display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px',
  borderBottom: `1px solid ${props.config.borderColor}`,
}))
</script>
