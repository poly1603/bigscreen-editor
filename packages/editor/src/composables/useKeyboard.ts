import { onMounted, onUnmounted } from 'vue'
import { useHistory } from './useHistory'

export function useKeyboard() {
  const { undo, redo } = useHistory()

  function onKeyDown(e: KeyboardEvent) {
    const ctrl = e.ctrlKey || e.metaKey

    if (ctrl && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo() }
    if (ctrl && e.key === 'z' && e.shiftKey) { e.preventDefault(); redo() }
    if (ctrl && e.key === 'y') { e.preventDefault(); redo() }
  }

  onMounted(() => window.addEventListener('keydown', onKeyDown))
  onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
}
