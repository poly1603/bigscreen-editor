import { ref } from 'vue'
import { useProjectStore } from '@bigscreen/core'
import { deepClone } from '@bigscreen/utils'

export function useHistory(maxSteps = 50) {
  const store = useProjectStore()
  const undoStack = ref<string[]>([])
  const redoStack = ref<string[]>([])

  function saveSnapshot() {
    const snapshot = JSON.stringify(store.project)
    undoStack.value.push(snapshot)
    if (undoStack.value.length > maxSteps) undoStack.value.shift()
    redoStack.value = []
  }

  function undo() {
    if (undoStack.value.length === 0) return
    const current = JSON.stringify(store.project)
    redoStack.value.push(current)
    const prev = undoStack.value.pop()!
    store.fromJSON(prev)
  }

  function redo() {
    if (redoStack.value.length === 0) return
    const current = JSON.stringify(store.project)
    undoStack.value.push(current)
    const next = redoStack.value.pop()!
    store.fromJSON(next)
  }

  const canUndo = () => undoStack.value.length > 0
  const canRedo = () => redoStack.value.length > 0

  return { saveSnapshot, undo, redo, canUndo, canRedo }
}
