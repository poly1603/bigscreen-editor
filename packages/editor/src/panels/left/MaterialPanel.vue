<template>
  <div class="bs-material-panel">
    <div class="bs-panel-header">
      <input class="bs-search-input" v-model="searchQuery" placeholder="搜索物料..." />
    </div>
    <div class="bs-material-list">
      <div v-for="category in categories" :key="category" class="bs-material-category">
        <div class="bs-category-header" @click="toggleCategory(category)">
          <span>{{ categoryLabels[category] || category }}</span>
          <span>{{ expandedCategories.has(category) ? '▼' : '▶' }}</span>
        </div>
        <div v-show="expandedCategories.has(category)" class="bs-category-items">
          <div
            v-for="material in getMaterialsByCategory(category)"
            :key="material.type"
            class="bs-material-card"
            draggable="true"
            @dragstart="onDragStart($event, material)"
          >
            <div class="bs-material-icon">{{ material.icon }}</div>
            <div class="bs-material-name">{{ material.name }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { materialRegistry, type MaterialCategory, type MaterialDefinition } from '@bigscreen/core'
import { useProjectStore } from '@bigscreen/core'
import { generateWidgetId } from '@bigscreen/utils'

const store = useProjectStore()
const searchQuery = ref('')
const expandedCategories = ref(new Set<string>(['base', 'chart', 'data', 'decoration', 'panel', 'card']))

const categoryLabels: Record<string, string> = {
  base: '📝 基础', chart: '📊 图表', map: '🗺️ 地图', data: '📈 数据展示',
  decoration: '🎨 装饰', panel: '📋 面板', card: '🃏 卡片',
  interact: '🎮 交互', media: '🎬 媒体', custom: '🔧 自定义',
}

const categories = computed(() => materialRegistry.getCategories())

function getMaterialsByCategory(category: string): MaterialDefinition[] {
  let items = materialRegistry.getByCategory(category as MaterialCategory)
  if (searchQuery.value) {
    const kw = searchQuery.value.toLowerCase()
    items = items.filter(m => m.name.toLowerCase().includes(kw) || m.type.toLowerCase().includes(kw))
  }
  return items
}

function toggleCategory(category: string) {
  if (expandedCategories.value.has(category)) {
    expandedCategories.value.delete(category)
  } else {
    expandedCategories.value.add(category)
  }
  expandedCategories.value = new Set(expandedCategories.value)
}

function onDragStart(e: DragEvent, material: MaterialDefinition) {
  e.dataTransfer!.setData('application/material-type', material.type)
  e.dataTransfer!.effectAllowed = 'copy'
}
</script>
