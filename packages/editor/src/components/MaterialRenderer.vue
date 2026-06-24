<template>
  <div class="bs-material-renderer" :style="wrapperStyle" v-show="widget.visible">
    <Suspense>
      <component :is="materialComponent" v-if="materialComponent"
        :config="widget.props" :data="widgetData" :editing="true" :widget-id="widget.id" />
      <template #fallback>
        <div class="bs-loading">加载中...</div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, ref, onMounted, onUnmounted, watch } from 'vue'
import { materialRegistry, type WidgetInstance } from '@bigscreen/core'
import { dataSourceManager } from '@bigscreen/datasource'

const props = defineProps<{ widget: WidgetInstance }>()
const widgetData = ref<any>(null)

const materialDef = computed(() => materialRegistry.get(props.widget.type))

const materialComponent = computed(() => {
  if (!materialDef.value) return null
  const comp = materialDef.value.component
  if (typeof comp === 'function') return defineAsyncComponent(comp as () => Promise<any>)
  return comp
})

const wrapperStyle = computed(() => ({
  width: '100%', height: '100%', position: 'relative' as const,
  opacity: props.widget.style.opacity ?? 1,
  zIndex: props.widget.style.zIndex ?? 0,
  borderRadius: props.widget.style.borderRadius ? `${props.widget.style.borderRadius}px` : undefined,
  overflow: props.widget.style.overflow || 'hidden',
  pointerEvents: props.widget.locked ? 'none' : 'auto',
}))

// 数据绑定
let unsubData: (() => void) | null = null

function setupDataBinding() {
  if (unsubData) unsubData()
  const binding = props.widget.dataBinding
  if (binding?.sourceId) {
    unsubData = dataSourceManager.subscribe(binding.sourceId, (data) => {
      if (binding.fieldMap) {
        const mapped: Record<string, any> = {}
        for (const [localField, remoteField] of Object.entries(binding.fieldMap)) {
          mapped[localField] = data?.[remoteField]
        }
        widgetData.value = mapped
      } else {
        widgetData.value = data
      }
    })
  }
}

onMounted(setupDataBinding)
watch(() => props.widget.dataBinding, setupDataBinding, { deep: true })
onUnmounted(() => { if (unsubData) unsubData() })
</script>
