<template>
  <div class="bs-zoom-bar">
    <button class="bs-zoom-btn" @click="emit('update:zoom', Math.max(10, zoom - 10))">−</button>
    <span class="bs-zoom-value" @click="emit('reset')">{{ Math.round(zoom) }}%</span>
    <button class="bs-zoom-btn" @click="emit('update:zoom', Math.min(500, zoom + 10))">+</button>
    <button class="bs-zoom-btn" @click="emit('reset')">⊡</button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ zoom: number }>()
const emit = defineEmits<{ 'update:zoom': [v: number]; reset: [] }>()
</script>
