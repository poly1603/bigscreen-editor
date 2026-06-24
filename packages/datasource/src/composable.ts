import { ref, onUnmounted, watch } from 'vue'
import type { DataSourceConfig } from '@bigscreen/core'
import { dataSourceManager } from './manager'

export function useDataSource(config: DataSourceConfig) {
  const data = ref<any>(null)
  const loading = ref(false)

  dataSourceManager.register(config)
  const unsub = dataSourceManager.subscribe(config.id, (d) => { data.value = d })

  onUnmounted(() => {
    unsub()
    dataSourceManager.unregister(config.id)
  })

  function refresh() {
    dataSourceManager.unregister(config.id)
    dataSourceManager.register(config)
  }

  return { data, loading, refresh }
}
