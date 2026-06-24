<template>
  <Teleport to="body">
    <template v-for="[id, dialog] in activeDialogs" :key="id">
      <Transition name="bs-dialog-fade">
        <div v-if="dialog.visible" class="bs-dialog-overlay" :style="overlayStyle(dialog)"
          @click.self="onOverlayClick(dialog)">
          <div class="bs-dialog-box" :style="boxStyle(dialog)">
            <button class="bs-dialog-close" @click="close(id)">✕</button>
            <div class="bs-dialog-body">
              <div v-for="w in dialog.config.widgets" :key="w.id" class="bs-dialog-widget"
                :style="dialogWidgetStyle(w)">
                <MaterialRenderer :widget="w" />
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </template>
  </Teleport>
</template>

<script setup lang="ts">
import { useDialogManager } from '@bigscreen/dialog'
import type { WidgetInstance, DialogStyle } from '@bigscreen/core'
import MaterialRenderer from './MaterialRenderer.vue'

const { activeDialogs, close } = useDialogManager()

function overlayStyle(dialog: any) {
  const s = dialog.config.style as DialogStyle
  return {
    background: s.overlay ? s.overlayColor : 'transparent',
  }
}

function boxStyle(dialog: any) {
  const s = dialog.config.style as DialogStyle
  return {
    width: `${s.width}px`,
    height: s.height ? `${s.height}px` : 'auto',
    background: s.backgroundColor,
    borderRadius: `${s.borderRadius}px`,
    boxShadow: s.boxShadow || '0 20px 60px rgba(0,0,0,0.5)',
    ...(s.position === 'top' ? { marginTop: '10vh' } : s.position === 'bottom' ? { marginBottom: '10vh', alignSelf: 'flex-end' } : {}),
  }
}

function dialogWidgetStyle(w: WidgetInstance) {
  return {
    gridColumn: `${w.grid.x + 1} / ${w.grid.x + w.grid.w + 1}`,
    gridRow: `${w.grid.y + 1} / ${w.grid.y + w.grid.h + 1}`,
  }
}

function onOverlayClick(dialog: any) {
  if (dialog.config.style.closeOnClickOutside) close(dialog.id)
}
</script>
