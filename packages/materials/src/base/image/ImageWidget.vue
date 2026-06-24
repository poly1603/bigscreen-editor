<template>
  <div class="bs-widget-image" :style="wrapperStyle">
    <img v-if="config.src" :src="config.src" :style="imgStyle" />
    <div v-else class="bs-image-placeholder">
      <span>📷</span>
      <span>拖入图片或填写URL</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ config: Record<string, any>; data?: any }>()

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', overflow: 'hidden',
  borderRadius: `${props.config.borderRadius}px`,
}))

const imgStyle = computed(() => ({
  width: '100%', height: '100%', objectFit: props.config.fit,
  opacity: props.config.opacity, filter: props.config.filter,
}))
</script>
