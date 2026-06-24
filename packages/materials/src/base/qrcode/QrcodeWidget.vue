<template>
  <div class="bs-widget-qrcode" :style="wrapperStyle">
    <div class="bs-qr-placeholder" :style="qrStyle">
      <div class="bs-qr-pattern" :style="{ borderColor: config.fgColor }" />
      <span class="bs-qr-text" :style="{ color: config.fgColor, fontSize: '10px' }}">QR</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }))
const qrStyle = computed(() => ({
  width: `${Math.min(props.config.size, 200)}px`, height: `${Math.min(props.config.size, 200)}px`,
  background: props.config.bgColor, border: `3px solid ${props.config.fgColor}`, borderRadius: '8px',
  display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center', gap: '8px',
}))
</script>
