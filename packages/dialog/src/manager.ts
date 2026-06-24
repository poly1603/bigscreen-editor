import { ref, reactive } from 'vue'
import type { DialogConfig } from '@bigscreen/core'

interface DialogInstance {
  id: string
  config: DialogConfig
  params: Record<string, any>
  visible: boolean
}

const activeDialogs = ref<Map<string, DialogInstance>>(new Map())

export function useDialogManager() {
  function open(dialogId: string, config: DialogConfig, params: Record<string, any> = {}) {
    activeDialogs.value.set(dialogId, {
      id: dialogId,
      config,
      params: { ...config.params?.reduce((acc, p) => ({ ...acc, [p.name]: p.defaultValue }), {}), ...params },
      visible: true,
    })
    activeDialogs.value = new Map(activeDialogs.value)
  }

  function close(dialogId: string) {
    const dialog = activeDialogs.value.get(dialogId)
    if (dialog) {
      dialog.visible = false
      setTimeout(() => {
        activeDialogs.value.delete(dialogId)
        activeDialogs.value = new Map(activeDialogs.value)
      }, 300)
    }
  }

  function closeAll() {
    activeDialogs.value.forEach((_, id) => close(id))
  }

  function isOpen(dialogId: string): boolean {
    return activeDialogs.value.has(dialogId) && activeDialogs.value.get(dialogId)!.visible
  }

  function getDialog(dialogId: string): DialogInstance | undefined {
    return activeDialogs.value.get(dialogId)
  }

  return { activeDialogs, open, close, closeAll, isOpen, getDialog }
}
