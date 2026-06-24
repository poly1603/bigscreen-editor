<template>
  <div class="bs-topbar">
    <div class="bs-topbar-left">
      <span class="bs-logo">📊 BigScreen</span>
      <button class="bs-btn" @click="store.undo()" title="撤销">↩️</button>
      <button class="bs-btn" @click="store.redo()" title="重做">↪️</button>
    </div>
    <div class="bs-topbar-center">
      <div class="bs-page-tabs">
        <div v-for="page in store.pages" :key="page.id"
          class="bs-page-tab" :class="{ active: store.activePageId === page.id }"
          @click="store.switchPage(page.id)">
          {{ page.name }}
        </div>
        <button class="bs-page-tab bs-page-add" @click="addPage">+</button>
      </div>
    </div>
    <div class="bs-topbar-right">
      <button class="bs-btn" @click="$emit('preview')">👁 预览</button>
      <button class="bs-btn" @click="doExport">📤 导出</button>
      <button class="bs-btn" @click="doSave">💾 保存</button>
      <button class="bs-btn" @click="showCanvasSettings = true">⚙ 设置</button>
    </div>

    <!-- Canvas Settings Modal -->
    <Teleport to="body">
      <div v-if="showCanvasSettings" class="bs-modal-overlay" @click.self="showCanvasSettings = false">
        <div class="bs-modal">
          <h3>画布设置</h3>
          <div class="bs-form-row">
            <label>宽度 (px)</label>
            <input type="number" v-model.number="canvasWidth" />
          </div>
          <div class="bs-form-row">
            <label>高度 (px)</label>
            <input type="number" v-model.number="canvasHeight" />
          </div>
          <div class="bs-form-row">
            <label>列数</label>
            <input type="number" v-model.number="canvasColumns" />
          </div>
          <div class="bs-form-row">
            <label>背景色</label>
            <input type="color" v-model="canvasBg" />
          </div>
          <div class="bs-form-row">
            <label>自适应方案</label>
            <select v-model="fitMode">
              <option value="vw">vw/vh</option>
              <option value="scale">scale</option>
              <option value="none">不自适应</option>
            </select>
          </div>
          <div class="bs-modal-actions">
            <button class="bs-btn" @click="applyCanvasSettings">确定</button>
            <button class="bs-btn bs-btn-secondary" @click="showCanvasSettings = false">取消</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useProjectStore } from '@bigscreen/core'
import { useCodeGenerator } from '../composables/useCodeGenerator'

defineEmits<{ preview: [] }>()

const store = useProjectStore()
const { exportHTML, exportJSON } = useCodeGenerator()

const showCanvasSettings = ref(false)
const canvasWidth = ref(store.canvas.width)
const canvasHeight = ref(store.canvas.height)
const canvasColumns = ref(store.canvas.columns)
const canvasBg = ref(store.canvas.backgroundColor)
const fitMode = ref(store.canvas.fitMode)

function addPage() {
  const name = `页面${store.pages.length + 1}`
  store.addPage(name)
}

function applyCanvasSettings() {
  store.updateCanvas({
    width: canvasWidth.value,
    height: canvasHeight.value,
    columns: canvasColumns.value,
    backgroundColor: canvasBg.value,
    fitMode: fitMode.value as any,
  })
  showCanvasSettings.value = false
}

function doExport() {
  exportHTML(store.project)
}

function doSave() {
  store.saveToLocalStorage()
}
</script>
