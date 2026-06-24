<template>
  <Teleport to="body">
    <Transition name="bs-dialog">
      <div v-if="visible" class="bs-dialog-overlay" :style="overlayStyle" @click.self="onOverlayClick">
        <div class="bs-dialog-container" :style="containerStyle">
          <button v-if="closeable" class="bs-dialog-close" @click="$emit('close')">✕</button>
          <div class="bs-dialog-body">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  visible: boolean
  width?: number
  height?: number
  position?: 'center' | 'top' | 'bottom'
  backgroundColor?: string
  borderRadius?: number
  overlay?: boolean
  overlayColor?: string
  closeable?: boolean
  closeOnClickOutside?: boolean
  animation?: string
}>()

const emit = defineEmits<{ close: [] }>()

const overlayStyle = computed(() => ({
  background: props.overlay !== false ? (props.overlayColor || 'rgba(0,0,0,0.6)') : 'transparent',
}))

const containerStyle = computed(() => ({
  width: `${props.width || 600}px`,
  height: props.height ? `${props.height}px` : 'auto',
  background: props.backgroundColor || 'rgba(6,30,61,0.95)',
  borderRadius: `${props.borderRadius || 12}px`,
  boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
  ...positionStyle(),
}))

function positionStyle() {
  const pos = props.position || 'center'
  if (pos === 'top') return { marginTop: '10vh' }
  if (pos === 'bottom') return { marginBottom: '10vh', alignSelf: 'flex-end' }
  return {}
}

function onOverlayClick() {
  if (props.closeOnClickOutside !== false) emit('close')
}
</script>
