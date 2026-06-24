<template>
  <div class="bs-animation-panel">
    <div class="bs-panel-header">
      <h4>动画配置</h4>
      <button class="bs-btn bs-btn-sm" @click="addAnimation">+ 添加</button>
    </div>
    <div v-if="!selectedWidget" class="bs-empty-state">请先选择物料</div>
    <div v-else>
      <div v-for="(anim, i) in selectedWidget.animations" :key="i" class="bs-anim-item">
        <div class="bs-anim-header">
          <select v-model="anim.type">
            <option value="entrance">入场</option>
            <option value="exit">退场</option>
            <option value="emphasis">强调</option>
            <option value="loop">循环</option>
          </select>
          <button class="bs-btn-icon" @click="removeAnimation(i)">🗑</button>
        </div>
        <div class="bs-prop-row">
          <label>预设</label>
          <select v-model="anim.preset">
            <option v-for="p in getPresets(anim.type)" :key="p" :value="p">{{ p }}</option>
          </select>
        </div>
        <div class="bs-prop-row">
          <label>时长(ms)</label>
          <input type="number" v-model.number="anim.duration" min="100" max="10000" step="100" />
        </div>
        <div class="bs-prop-row">
          <label>延迟(ms)</label>
          <input type="number" v-model.number="anim.delay" min="0" max="10000" step="100" />
        </div>
        <div class="bs-prop-row">
          <label>缓动</label>
          <select v-model="anim.easing">
            <option value="linear">linear</option>
            <option value="ease">ease</option>
            <option value="ease-in">ease-in</option>
            <option value="ease-out">ease-out</option>
            <option value="ease-in-out">ease-in-out</option>
            <option value="bounce">bounce</option>
          </select>
        </div>
        <div class="bs-prop-row">
          <label>循环次数</label>
          <input type="number" v-model.number="anim.iterationCount" min="-1" max="100" />
          <span class="bs-hint">-1=无限</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore, type AnimationConfig } from '@bigscreen/core'
import { useSelection } from '@bigscreen/canvas'
import { entrancePresets, exitPresets, emphasisPresets, loopPresets } from '@bigscreen/animation'

const store = useProjectStore()
const { firstSelectedId } = useSelection()

const selectedWidget = computed(() => {
  if (!firstSelectedId.value) return null
  return store.activePage?.widgets.find(w => w.id === firstSelectedId.value) || null
})

function getPresets(type: string): string[] {
  const map: Record<string, Record<string, any>> = {
    entrance: entrancePresets, exit: exitPresets, emphasis: emphasisPresets, loop: loopPresets,
  }
  return Object.keys(map[type] || {})
}

function addAnimation() {
  if (!selectedWidget.value) return
  const newAnim: AnimationConfig = {
    type: 'entrance', preset: 'fadeIn', duration: 800, delay: 0,
    easing: 'ease', iterationCount: 1,
  }
  const animations = [...selectedWidget.value.animations, newAnim]
  store.updateWidget(selectedWidget.value.id, { animations })
}

function removeAnimation(index: number) {
  if (!selectedWidget.value) return
  const animations = selectedWidget.value.animations.filter((_: any, i: number) => i !== index)
  store.updateWidget(selectedWidget.value.id, { animations })
}
</script>
