<template>
  <div class="bs-widget-iframe" :style="wrapperStyle">
    <iframe v-if="config.src" :src="config.src" :style="iframeStyle"
      :sandbox="config.sandbox ? 'allow-scripts allow-same-origin' : undefined" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', overflow: 'hidden', border: props.config.border ? '1px solid rgba(0,212,255,0.2)' : 'none', borderRadius: '4px' }))
const iframeStyle = computed(() => ({ width: '100%', height: '100%', border: 'none' }))
</script>
