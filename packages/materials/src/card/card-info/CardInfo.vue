<template>
  <div class="bs-widget-card-info" :style="wrapperStyle">
    <div class="bs-info-avatar" :style="avatarStyle">{{ config.avatar }}</div>
    <div class="bs-info-content">
      <div class="bs-info-name" style="font-size:16px;font-weight:600;">{{ config.name }}</div>
      <div class="bs-info-title" style="font-size:12px;color:rgba(255,255,255,0.5);margin-top:2px;">{{ config.title }}</div>
      <div class="bs-info-tags" style="display:flex;gap:4px;margin-top:8px;flex-wrap:wrap;">
        <span v-for="tag in tags" :key="tag" :style="tagStyle">{{ tag }}</span>
      </div>
      <div class="bs-info-desc" style="font-size:12px;color:rgba(255,255,255,0.6);margin-top:8px;">{{ config.desc }}</div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ config: Record<string, any> }>()
const tags = computed(() => { try { return typeof props.config.tags === 'string' ? JSON.parse(props.config.tags) : (props.config.tags || []) } catch { return [] } })
const wrapperStyle = computed(() => ({ width: '100%', height: '100%', display: 'flex', gap: '16px', padding: '16px', background: 'var(--bs-bg-card)', border: '1px solid var(--bs-border-color)', borderRadius: '8px' }))
const avatarStyle = computed(() => ({ width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${props.config.color}20`, borderRadius: '50%', fontSize: '24px', flexShrink: 0 }))
const tagStyle = computed(() => ({ padding: '2px 8px', background: `${props.config.color}15`, color: props.config.color, borderRadius: '10px', fontSize: '11px' }))
</script>
