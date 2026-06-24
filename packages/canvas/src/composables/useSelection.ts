import { ref, computed } from 'vue'

export function useSelection() {
  const selectedIds = ref<Set<string>>(new Set())

  const selectedCount = computed(() => selectedIds.value.size)
  const hasSelection = computed(() => selectedIds.value.size > 0)
  const isSingleSelection = computed(() => selectedIds.value.size === 1)
  const firstSelectedId = computed(() =>
    selectedIds.value.size > 0 ? Array.from(selectedIds.value)[0] : null
  )

  function select(id: string): void {
    selectedIds.value.clear()
    selectedIds.value.add(id)
    selectedIds.value = new Set(selectedIds.value)
  }

  function addToSelection(id: string): void {
    selectedIds.value.add(id)
    selectedIds.value = new Set(selectedIds.value)
  }

  function toggleSelection(id: string): void {
    if (selectedIds.value.has(id)) {
      selectedIds.value.delete(id)
    } else {
      selectedIds.value.add(id)
    }
    selectedIds.value = new Set(selectedIds.value)
  }

  function deselect(id: string): void {
    selectedIds.value.delete(id)
    selectedIds.value = new Set(selectedIds.value)
  }

  function clearSelection(): void {
    selectedIds.value = new Set()
  }

  function isSelected(id: string): boolean {
    return selectedIds.value.has(id)
  }

  function getSelectedArray(): string[] {
    return Array.from(selectedIds.value)
  }

  return {
    selectedIds, selectedCount, hasSelection, isSingleSelection, firstSelectedId,
    select, addToSelection, toggleSelection, deselect, clearSelection,
    isSelected, getSelectedArray,
  }
}
