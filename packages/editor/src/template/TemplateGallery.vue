<template>
  <Teleport to="body">
    <div class="bs-template-overlay" @click.self="$emit('close')">
      <div class="bs-template-gallery">
        <div class="bs-template-header">
          <h2>选择大屏模板</h2>
          <button class="bs-close-btn" @click="$emit('close')">✕</button>
        </div>
        <div class="bs-template-filters">
          <button v-for="cat in categories" :key="cat.value"
            class="bs-filter-btn" :class="{ active: activeCategory === cat.value }"
            @click="activeCategory = cat.value">{{ cat.label }}</button>
        </div>
        <div class="bs-template-grid">
          <div class="bs-template-card bs-template-blank" @click="onBlank">
            <span>➕</span>
            <span>空白模板</span>
          </div>
          <div v-for="tpl in filteredTemplates" :key="tpl.id"
            class="bs-template-card" @click="$emit('apply', tpl.id)">
            <div class="bs-template-thumb" :style="thumbStyle(tpl)" />
            <div class="bs-template-info">
              <h4>{{ tpl.name }}</h4>
              <p>{{ tpl.description }}</p>
              <div class="bs-template-tags">
                <span v-for="tag in tpl.tags" :key="tag" class="bs-tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { getAllTemplates } from '@bigscreen/template'
import { useProjectStore } from '@bigscreen/core'

const emit = defineEmits<{ close: []; apply: [templateId: string] }>()
const store = useProjectStore()
const activeCategory = ref('all')

const categories = [
  { value: 'all', label: '全部' },
  { value: 'monitor', label: '监控' },
  { value: 'dashboard', label: '看板' },
  { value: 'exhibition', label: '展厅' },
  { value: 'command', label: '指挥' },
]

const templates = computed(() => getAllTemplates())

const filteredTemplates = computed(() => {
  if (activeCategory.value === 'all') return templates.value
  return templates.value.filter(t => t.category === activeCategory.value)
})

function thumbStyle(tpl: any) {
  return {
    background: tpl.thumbnail ? `url(${tpl.thumbnail}) center/cover` : 'linear-gradient(135deg, #0a0e27, #162447)',
  }
}

function onBlank() {
  store.resetProject()
  emit('close')
}
</script>
