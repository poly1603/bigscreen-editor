<template>
  <div class="bs-page-panel">
    <div class="bs-panel-header">
      <h4>页面管理</h4>
      <button class="bs-btn bs-btn-sm" @click="addPage">+ 新建页面</button>
    </div>
    <div class="bs-page-list">
      <div v-for="page in pages" :key="page.id"
        class="bs-page-item" :class="{ active: page.id === store.activePageId }"
        @click="store.switchPage(page.id)">
        <div class="bs-page-info">
          <span class="bs-page-icon">{{ page.icon || '📄' }}</span>
          <div>
            <div class="bs-page-name">{{ page.name }}</div>
            <div class="bs-page-path">{{ page.path }}</div>
          </div>
        </div>
        <div class="bs-page-actions">
          <span class="bs-page-count">{{ page.widgets.length }} 物料</span>
          <button class="bs-btn-icon" @click.stop="editPage(page)">⚙</button>
          <button class="bs-btn-icon" @click.stop="removePage(page.id)" v-if="pages.length > 1">🗑</button>
        </div>
      </div>
    </div>

    <!-- Edit Dialog -->
    <Teleport to="body">
      <div v-if="editingPage" class="bs-modal-overlay" @click.self="editingPage = null">
        <div class="bs-modal">
          <h3>编辑页面</h3>
          <div class="bs-form-row"><label>名称</label><input v-model="editingPage.name" /></div>
          <div class="bs-form-row"><label>路径</label><input v-model="editingPage.path" /></div>
          <div class="bs-form-row"><label>图标</label><input v-model="editingPage.icon" /></div>
          <div class="bs-modal-actions">
            <button class="bs-btn" @click="savePage">保存</button>
            <button class="bs-btn bs-btn-secondary" @click="editingPage = null">取消</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProjectStore, type PageConfig } from '@bigscreen/core'

const store = useProjectStore()
const editingPage = ref<PageConfig | null>(null)
const pages = computed(() => store.pages)

function addPage() {
  store.addPage(`页面${pages.value.length + 1}`)
}

function removePage(id: string) {
  store.removePage(id)
}

function editPage(page: PageConfig) {
  editingPage.value = { ...page }
}

function savePage() {
  if (!editingPage.value) return
  store.updatePage(editingPage.value.id, {
    name: editingPage.value.name,
    path: editingPage.value.path,
    icon: editingPage.value.icon,
  })
  editingPage.value = null
}
</script>
