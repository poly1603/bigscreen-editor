import { watch } from 'vue'
import { useProjectStore } from '@bigscreen/core'
import { debounce } from '@bigscreen/utils'

export function useAutoSave(interval = 30000) {
  const store = useProjectStore()

  const save = debounce(() => {
    store.saveToLocalStorage()
  }, 2000)

  watch(() => store.isDirty, (dirty) => {
    if (dirty) save()
  })

  // Periodic save
  const timer = setInterval(() => {
    if (store.isDirty) store.saveToLocalStorage()
  }, interval)

  return () => clearInterval(timer)
}
