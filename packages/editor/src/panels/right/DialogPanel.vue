<template>
  <div class="bs-dialog-panel">
    <div class="bs-panel-header">
      <h4>弹窗管理</h4>
      <button class="bs-btn bs-btn-sm" @click="addDialog">+ 新建弹窗</button>
    </div>
    <div class="bs-dialog-list">
      <div v-for="dialog in dialogs" :key="dialog.id" class="bs-dialog-item">
        <div class="bs-dialog-info">
          <span class="bs-dialog-icon">💬</span>
          <div>
            <div class="bs-dialog-name">{{ dialog.name }}</div>
            <div class="bs-dialog-trigger">触发: {{ triggerLabel(dialog.trigger.type) }}</div>
          </div>
        </div>
        <div class="bs-dialog-actions">
          <button class="bs-btn-icon" @click="editDialog(dialog)">⚙</button>
          <button class="bs-btn-icon" @click="removeDialog(dialog.id)">🗑</button>
        </div>
      </div>
      <div v-if="dialogs.length === 0" class="bs-empty">暂无弹窗，点击上方按钮创建</div>
    </div>

    <Teleport to="body">
      <div v-if="editing" class="bs-modal-overlay" @click.self="editing = null">
        <div class="bs-modal bs-modal-lg">
          <h3>编辑弹窗</h3>
          <div class="bs-form-row"><label>名称</label><input v-model="editing.name" /></div>
          <div class="bs-form-row"><label>触发方式</label>
            <select v-model="editing.trigger.type">
              <option value="widgetClick">物料点击</option>
              <option value="timer">定时</option>
              <option value="variable">变量变化</option>
              <option value="global">页面加载</option>
              <option value="manual">手动调用</option>
            </select>
          </div>
          <div class="bs-form-row" v-if="editing.trigger.type === 'timer'">
            <label>间隔(ms)</label><input type="number" v-model.number="editing.trigger.timer" />
          </div>
          <div class="bs-form-row"><label>宽度</label><input type="number" v-model.number="editing.style.width" /></div>
          <div class="bs-form-row"><label>高度</label><input type="number" v-model.number="editing.style.height" /></div>
          <div class="bs-form-row"><label>背景色</label><input type="color" v-model="editing.style.backgroundColor" /></div>
          <div class="bs-form-row"><label>遮罩</label><input type="checkbox" v-model="editing.style.overlay" /></div>
          <div class="bs-form-row"><label>可关闭</label><input type="checkbox" v-model="editing.style.closeable" /></div>
          <div class="bs-form-row"><label>动画</label>
            <select v-model="editing.style.animation">
              <option value="fade">淡入</option><option value="zoom">缩放</option>
              <option value="slide-up">上滑</option><option value="slide-down">下滑</option>
            </select>
          </div>
          <div class="bs-modal-actions">
            <button class="bs-btn" @click="saveDialog">保存</button>
            <button class="bs-btn bs-btn-secondary" @click="editing = null">取消</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProjectStore, type DialogConfig, type DialogStyle } from '@bigscreen/core'
import { generateId } from '@bigscreen/utils'

const store = useProjectStore()
const editing = ref<DialogConfig | null>(null)
const dialogs = computed(() => store.project.dialogs)

function triggerLabel(type: string): string {
  const map: Record<string, string> = { widgetClick: '物料点击', timer: '定时', variable: '变量', global: '页面加载', manual: '手动' }
  return map[type] || type
}

function addDialog() {
  editing.value = {
    id: generateId('dialog'),
    name: '新弹窗',
    trigger: { type: 'manual' },
    style: {
      width: 800, height: 600, position: 'center',
      backgroundColor: 'rgba(6,30,61,0.95)', borderRadius: 12,
      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
      overlay: true, overlayColor: 'rgba(0,0,0,0.6)',
      closeable: true, closeOnClickOutside: true, animation: 'zoom',
    },
    widgets: [],
  }
}

function editDialog(dialog: DialogConfig) {
  editing.value = JSON.parse(JSON.stringify(dialog))
}

function saveDialog() {
  if (!editing.value) return
  const existing = dialogs.value.find(d => d.id === editing.value!.id)
  if (existing) {
    store.updateDialog(editing.value.id, editing.value)
  } else {
    store.addDialog(editing.value)
  }
  editing.value = null
}

function removeDialog(id: string) {
  store.removeDialog(id)
}
</script>
