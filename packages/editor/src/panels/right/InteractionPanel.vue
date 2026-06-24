<template>
  <div class="bs-interaction-panel">
    <div class="bs-panel-header">
      <h4>交互事件</h4>
      <button v-if="selectedWidget" class="bs-btn bs-btn-sm" @click="addEvent">+ 添加事件</button>
    </div>
    <div v-if="!selectedWidget" class="bs-empty">请先选择物料</div>
    <div v-else>
      <div v-for="(evt, i) in selectedWidget.events" :key="i" class="bs-event-item">
        <div class="bs-event-header">
          <select v-model="evt.trigger">
            <option value="click">点击</option>
            <option value="dblclick">双击</option>
            <option value="hover">悬浮</option>
            <option value="rightClick">右键</option>
          </select>
          <button class="bs-btn-icon" @click="removeEvent(i)">🗑</button>
        </div>
        <div class="bs-event-actions">
          <div v-for="(action, j) in evt.actions" :key="j" class="bs-action-item">
            <select v-model="action.type">
              <option value="openDialog">打开弹窗</option>
              <option value="navigatePage">页面跳转</option>
              <option value="openLink">打开链接</option>
              <option value="setVariable">设置变量</option>
              <option value="switchVisible">显示/隐藏</option>
              <option value="filterData">筛选数据</option>
              <option value="customScript">自定义脚本</option>
            </select>
            <button class="bs-btn-icon" @click="removeAction(i, j)">✕</button>
            <!-- Action config -->
            <div class="bs-action-config">
              <input v-if="action.type === 'openLink'" v-model="action.config.url" placeholder="URL" />
              <input v-if="action.type === 'setVariable'" v-model="action.config.name" placeholder="变量名" />
              <input v-if="action.type === 'setVariable'" v-model="action.config.value" placeholder="值" />
            </div>
          </div>
          <button class="bs-btn bs-btn-sm" @click="addAction(i)">+ 添加动作</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore, type WidgetEventConfig } from '@bigscreen/core'
import { useSelection } from '@bigscreen/canvas'

const store = useProjectStore()
const { firstSelectedId } = useSelection()

const selectedWidget = computed(() => {
  if (!firstSelectedId.value) return null
  return store.activePage?.widgets.find(w => w.id === firstSelectedId.value) || null
})

function addEvent() {
  if (!selectedWidget.value) return
  const events = [...selectedWidget.value.events, { trigger: 'click' as const, actions: [] }]
  store.updateWidget(selectedWidget.value.id, { events })
}

function removeEvent(i: number) {
  if (!selectedWidget.value) return
  const events = selectedWidget.value.events.filter((_: any, idx: number) => idx !== i)
  store.updateWidget(selectedWidget.value.id, { events })
}

function addAction(eventIdx: number) {
  if (!selectedWidget.value) return
  const events = [...selectedWidget.value.events]
  events[eventIdx].actions.push({ type: 'openDialog', config: {} })
  store.updateWidget(selectedWidget.value.id, { events })
}

function removeAction(eventIdx: number, actionIdx: number) {
  if (!selectedWidget.value) return
  const events = [...selectedWidget.value.events]
  events[eventIdx].actions = events[eventIdx].actions.filter((_: any, i: number) => i !== actionIdx)
  store.updateWidget(selectedWidget.value.id, { events })
}
</script>
