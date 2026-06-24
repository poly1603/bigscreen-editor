<template>
  <div class="bs-canvas-settings">
    <div class="bs-panel-header"><h4>画布设置</h4></div>
    <div class="bs-settings-form">
      <div class="bs-form-group">
        <h5>尺寸</h5>
        <div class="bs-form-row"><label>宽度 (px)</label><input type="number" v-model.number="form.width" @change="apply" /></div>
        <div class="bs-form-row"><label>高度 (px)</label><input type="number" v-model.number="form.height" @change="apply" /></div>
        <div class="bs-form-row"><label>列数</label><input type="number" v-model.number="form.columns" @change="apply" /></div>
        <div class="bs-form-row"><label>行高 (px)</label><input type="number" v-model.number="form.rowHeight" @change="apply" /></div>
      </div>
      <div class="bs-form-group">
        <h5>背景</h5>
        <div class="bs-form-row"><label>背景色</label><input type="color" v-model="form.backgroundColor" @change="apply" /></div>
        <div class="bs-form-row"><label>背景图</label><input v-model="form.backgroundImage" @change="apply" placeholder="URL" /></div>
        <div class="bs-form-row"><label>填充方式</label>
          <select v-model="form.backgroundSize" @change="apply">
            <option value="cover">覆盖</option><option value="contain">包含</option>
            <option value="repeat">平铺</option><option value="100% 100%">拉伸</option>
          </select>
        </div>
      </div>
      <div class="bs-form-group">
        <h5>自适应</h5>
        <div class="bs-form-row"><label>方案</label>
          <select v-model="form.fitMode" @change="apply">
            <option value="vw">vw/vh</option><option value="scale">scale</option>
            <option value="none">不自适应</option>
          </select>
        </div>
      </div>
      <div class="bs-form-group">
        <h5>辅助</h5>
        <div class="bs-form-row"><label>显示网格</label><input type="checkbox" v-model="form.showGrid" @change="apply" /></div>
        <div class="bs-form-row"><label>显示标尺</label><input type="checkbox" v-model="form.showRuler" @change="apply" /></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useProjectStore } from '@bigscreen/core'

const store = useProjectStore()

const form = reactive({
  width: store.canvas.width,
  height: store.canvas.height,
  columns: store.canvas.columns,
  rowHeight: store.canvas.rowHeight,
  backgroundColor: store.canvas.backgroundColor,
  backgroundImage: store.canvas.backgroundImage || '',
  backgroundSize: store.canvas.backgroundSize,
  fitMode: store.canvas.fitMode,
  showGrid: store.canvas.showGrid ?? false,
  showRuler: store.canvas.showRuler ?? true,
})

function apply() {
  store.updateCanvas({ ...form })
}
</script>
