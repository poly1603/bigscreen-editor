<template>
  <div class="bs-widget-panel-base" :style="wrapperStyle">
    <div v-if="config.showTitle" class="bs-panel-title" :style="titleStyle">
      <span>{{ config.title }}</span>
    </div>
    <div class="bs-panel-content" :style="contentStyle">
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
}))

const titleStyle = computed(() => ({
  padding: '8px 16px', background: props.config.titleBg,
  color: props.config.titleColor, fontSize: '14px', fontWeight: '600',
  borderBottom: `1px solid ${props.config.borderColor}`,
  letterSpacing: '1px',
}))

const contentStyle = computed(() => ({
  flex: 1, padding: `${props.config.padding}px`, overflow: 'hidden',
}))
</script>
