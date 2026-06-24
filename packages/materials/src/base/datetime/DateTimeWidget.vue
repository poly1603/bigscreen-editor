<template>
  <div class="bs-widget-datetime" :style="wrapperStyle">
    <span class="bs-datetime-text">{{ formattedTime }}</span>
    <span v-if="config.showWeekday" class="bs-datetime-weekday">{{ weekday }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import dayjs from 'dayjs'

const props = defineProps<{ config: Record<string, any> }>()
const now = ref(dayjs())
let timer: ReturnType<typeof setInterval>

onMounted(() => { timer = setInterval(() => { now.value = dayjs() }, 1000) })
onUnmounted(() => clearInterval(timer))

const formattedTime = computed(() => now.value.format(props.config.format))
const weekday = computed(() => {
  const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return days[now.value.day()]
})

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
  fontSize: `${props.config.fontSize}px`,
  color: props.config.color,
  fontFamily: props.config.fontFamily === 'number' ? "var(--bs-font-number, 'DIN Alternate Bold', sans-serif)" : 'inherit',
}))
</script>
