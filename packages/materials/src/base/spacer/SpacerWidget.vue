<template>
  <div class="bs-widget-spacer" :style="style" />
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const style = computed(() => ({
  width: '100%', height: '100%',
  border: props.config.showBorder ? '1px dashed rgba(88,166,255,0.3)' : 'none',
  borderRadius: '4px', background: 'rgba(88,166,255,0.03)',
}))
</script>
