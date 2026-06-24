<template>
  <div class="bs-datasource-panel">
    <div class="bs-panel-header">
      <h4>数据源管理</h4>
      <button class="bs-btn bs-btn-sm" @click="addDataSource">+ 新增</button>
    </div>
    <div class="bs-datasource-list">
      <div v-for="ds in dataSources" :key="ds.id" class="bs-datasource-item" @click="selectDS(ds)">
        <div class="bs-ds-name">{{ ds.name }}</div>
        <div class="bs-ds-type">{{ ds.type }}</div>
        <button class="bs-btn-icon" @click.stop="removeDS(ds.id)">🗑</button>
      </div>
    </div>

    <!-- Edit Form -->
    <div v-if="editingDS" class="bs-ds-edit">
      <h4>编辑数据源</h4>
      <div class="bs-prop-row">
        <label>名称</label><input v-model="editingDS.name" />
      </div>
      <div class="bs-prop-row">
        <label>类型</label>
        <select v-model="editingDS.type">
          <option value="static">静态数据</option>
          <option value="api">API</option>
          <option value="websocket">WebSocket</option>
          <option value="timer">定时器</option>
        </select>
      </div>
      <div v-if="editingDS.type === 'api'" class="bs-prop-row">
        <label>URL</label><input v-model="editingDS.config.url" />
      </div>
      <div v-if="editingDS.type === 'api'" class="bs-prop-row">
        <label>轮询间隔(ms)</label><input type="number" v-model.number="editingDS.pollingInterval" />
      </div>
      <div v-if="editingDS.type === 'websocket'" class="bs-prop-row">
        <label>WS地址</label><input v-model="editingDS.config.url" />
      </div>
      <div v-if="editingDS.type === 'static'" class="bs-prop-row">
        <label>JSON数据</label><textarea v-model="editingDS.config.dataStr" rows="4" />
      </div>
      <div class="bs-modal-actions">
        <button class="bs-btn" @click="saveDS">保存</button>
        <button class="bs-btn bs-btn-secondary" @click="editingDS = null">取消</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProjectStore, type DataSourceConfig } from '@bigscreen/core'
import { generateId } from '@bigscreen/utils'

const store = useProjectStore()
const editingDS = ref<any>(null)

const dataSources = computed(() => store.project.globalDataSources)

function addDataSource() {
  editingDS.value = {
    id: generateId('ds'),
    name: '新数据源',
    type: 'static',
    config: { dataStr: '[]', url: '' },
    pollingInterval: 0,
  }
}

function selectDS(ds: DataSourceConfig) {
  editingDS.value = { ...ds, config: { ...ds.config, dataStr: JSON.stringify(ds.config.data || [], null, 2) } }
}

function saveDS() {
  if (!editingDS.value) return
  const ds = { ...editingDS.value }
  if (ds.type === 'static') {
    try { ds.config.data = JSON.parse(ds.config.dataStr) } catch { ds.config.data = [] }
  }
  delete ds.config.dataStr

  const existing = dataSources.value.find(d => d.id === ds.id)
  if (existing) {
    store.updateDataSource(ds.id, ds)
  } else {
    store.addDataSource(ds)
  }
  editingDS.value = null
}

function removeDS(id: string) {
  store.removeDataSource(id)
}
</script>
