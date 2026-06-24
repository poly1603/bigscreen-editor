import { ref, onMounted, onUnmounted, watch, type Ref } from 'vue'
import type { AnimationConfig } from '@bigscreen/core'
import { applyAnimation } from './engine'

export function useAnimation(el: Ref<HTMLElement | undefined>, configs: Ref<AnimationConfig[]>) {
  const cleanups: (() => void)[] = []

  function play() {
    stop()
    if (!el.value || !configs.value) return
    for (const config of configs.value) {
      const cleanup = applyAnimation(el.value, config)
      if (cleanup) cleanups.push(cleanup)
    }
  }

  function stop() {
    cleanups.forEach(fn => fn())
    cleanups.length = 0
  }

  onMounted(() => play())
  onUnmounted(() => stop())
  watch(configs, () => play(), { deep: true })

  return { play, stop }
}
