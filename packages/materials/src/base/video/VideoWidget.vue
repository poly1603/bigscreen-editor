<template>
  <div class="bs-widget-video" :style="wrapperStyle">
    <video v-if="config.src" ref="videoRef" :style="videoStyle"
      :src="config.src" :poster="config.poster"
      :autoplay="config.autoplay" :loop="config.loop" :muted="config.muted" :controls="config.controls" />
    <div v-else class="bs-video-placeholder">
      <span>🎬</span><span>填写视频URL</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ config: Record<string, any> }>()
const videoRef = ref<HTMLVideoElement>()

const wrapperStyle = computed(() => ({ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '4px', background: '#000' }))
const videoStyle = computed(() => ({ width: '100%', height: '100%', objectFit: props.config.objectFit }))
</script>
