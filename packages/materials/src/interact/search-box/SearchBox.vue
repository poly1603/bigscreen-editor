<template>
  <div class="bs-widget-search-box" :style="wrapperStyle">
    <span style="color:rgba(255,255,255,0.3);font-size:14px;">🔍</span>
    <input :placeholder="config.placeholder" style="flex:1;background:none;border:none;color:#fff;outline:none;font-size:13px;" />
    <button v-if="config.showButton" :style="{ background: config.color, border: 'none', color: '#fff', padding: '4px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }">
      {{ config.buttonText }}
    </button>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px', background: 'var(--bs-bg-card)', border: `1px solid ${props.config.color}30`, borderRadius: '6px' }))
</script>
