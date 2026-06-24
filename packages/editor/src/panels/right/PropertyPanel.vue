<template>
  <div class="bs-property-panel">
    <div v-if="!selectedWidget" class="bs-empty-state">
      <p>请选择一个物料</p>
    </div>
    <div v-else>
      <!-- 通用属性 -->
      <div class="bs-prop-group">
        <div class="bs-group-header">位置与尺寸</div>
        <div class="bs-prop-row">
          <label>X</label><input type="number" :value="selectedWidget.grid.x" @change="updateGrid('x', $event)" />
          <label>Y</label><input type="number" :value="selectedWidget.grid.y" @change="updateGrid('y', $event)" />
        </div>
        <div class="bs-prop-row">
          <label>W</label><input type="number" :value="selectedWidget.grid.w" @change="updateGrid('w', $event)" />
          <label>H</label><input type="number" :value="selectedWidget.grid.h" @change="updateGrid('h', $event)" />
        </div>
      </div>

      <!-- 样式属性 -->
      <div class="bs-prop-group">
        <div class="bs-group-header">样式</div>
        <div class="bs-prop-row">
          <label>透明度</label>
          <input type="range" min="0" max="1" step="0.05" :value="selectedWidget.style.opacity ?? 1"
            @input="updateStyle('opacity', parseFloat(($event.target as HTMLInputElement).value))" />
        </div>
        <div class="bs-prop-row">
          <label>层级</label>
          <input type="number" :value="selectedWidget.style.zIndex ?? 0"
            @change="updateStyle('zIndex', parseInt(($event.target as HTMLInputElement).value))" />
        </div>
      </div>

      <!-- 物料属性 -->
      <div v-for="[group, schemas] in groupedSchemas" :key="group" class="bs-prop-group">
        <div class="bs-group-header" @click="toggleGroup(group)">
          {{ group }} {{ collapsedGroups.has(group) ? '▶' : '▼' }}
        </div>
        <div v-show="!collapsedGroups.has(group)">
          <div v-for="schema in schemas" :key="schema.key" class="bs-prop-row">
            <label>{{ schema.label }}</label>
            <!-- String -->
            <input v-if="schema.type === 'string'" type="text"
              :value="selectedWidget.props[schema.key] ?? schema.defaultValue"
              @input="updateProp(schema.key, ($event.target as HTMLInputElement).value)" />
            <!-- Textarea -->
            <textarea v-else-if="schema.type === 'textarea'"
              :value="selectedWidget.props[schema.key] ?? schema.defaultValue"
              @input="updateProp(schema.key, ($event.target as HTMLTextAreaElement).value)" />
            <!-- Number -->
            <input v-else-if="schema.type === 'number'" type="number"
              :min="(schema as any).min" :max="(schema as any).max" :step="(schema as any).step"
              :value="selectedWidget.props[schema.key] ?? schema.defaultValue"
              @input="updateProp(schema.key, parseFloat(($event.target as HTMLInputElement).value))" />
            <!-- Boolean -->
            <input v-else-if="schema.type === 'boolean'" type="checkbox"
              :checked="selectedWidget.props[schema.key] ?? schema.defaultValue"
              @change="updateProp(schema.key, ($event.target as HTMLInputElement).checked)" />
            <!-- Color -->
            <input v-else-if="schema.type === 'color'" type="color"
              :value="selectedWidget.props[schema.key] ?? schema.defaultValue"
              @input="updateProp(schema.key, ($event.target as HTMLInputElement).value)" />
            <!-- Select -->
            <select v-else-if="schema.type === 'select'"
              :value="selectedWidget.props[schema.key] ?? schema.defaultValue"
              @change="updateProp(schema.key, ($event.target as HTMLSelectElement).value)">
              <option v-for="opt in (schema as any).options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
            </select>
            <!-- Slider -->
            <input v-else-if="schema.type === 'slider'" type="range"
              :min="(schema as any).min" :max="(schema as any).max" :step="(schema as any).step || 1"
              :value="selectedWidget.props[schema.key] ?? schema.defaultValue"
              @input="updateProp(schema.key, parseFloat(($event.target as HTMLInputElement).value))" />
            <!-- Json -->
            <textarea v-else-if="schema.type === 'json'" rows="4"
              :value="JSON.stringify(selectedWidget.props[schema.key] ?? schema.defaultValue, null, 2)"
              @blur="updatePropJson(schema.key, ($event.target as HTMLTextAreaElement).value)" />
            <!-- Code -->
            <textarea v-else-if="schema.type === 'code'" rows="6" class="bs-code-input"
              :value="selectedWidget.props[schema.key] ?? schema.defaultValue"
              @blur="updateProp(schema.key, ($event.target as HTMLTextAreaElement).value)" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProjectStore, materialRegistry, groupSchemas, resolveVisibleSchemas } from '@bigscreen/core'
import { useSelection } from '@bigscreen/canvas'

const store = useProjectStore()
const { firstSelectedId } = useSelection()
const collapsedGroups = ref(new Set<string>())

const selectedWidget = computed(() => {
  if (!firstSelectedId.value) return null
  return store.activePage?.widgets.find(w => w.id === firstSelectedId.value) || null
})

const materialDef = computed(() => {
  if (!selectedWidget.value) return null
  return materialRegistry.get(selectedWidget.value.type)
})

const groupedSchemas = computed(() => {
  if (!materialDef.value || !selectedWidget.value) return new Map()
  const visible = resolveVisibleSchemas(materialDef.value.propsSchema, selectedWidget.value.props)
  return groupSchemas(visible)
})

function updateGrid(key: string, e: Event) {
  if (!selectedWidget.value) return
  const val = parseInt((e.target as HTMLInputElement).value)
  store.updateWidgetGrid(selectedWidget.value.id, { [key]: val })
}

function updateStyle(key: string, value: any) {
  if (!selectedWidget.value) return
  store.updateWidget(selectedWidget.value.id, { style: { ...selectedWidget.value.style, [key]: value } })
}

function updateProp(key: string, value: any) {
  if (!selectedWidget.value) return
  store.updateWidgetProps(selectedWidget.value.id, { [key]: value })
}

function updatePropJson(key: string, jsonStr: string) {
  try {
    const value = JSON.parse(jsonStr)
    updateProp(key, value)
  } catch {}
}

function toggleGroup(group: string) {
  if (collapsedGroups.value.has(group)) {
    collapsedGroups.value.delete(group)
  } else {
    collapsedGroups.value.add(group)
  }
  collapsedGroups.value = new Set(collapsedGroups.value)
}
</script>
