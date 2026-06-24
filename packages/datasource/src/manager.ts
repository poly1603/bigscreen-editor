import type { DataSourceConfig } from '@bigscreen/core'
import { ref, reactive } from 'vue'

type DataCallback = (data: any) => void

class DataSourceManager {
  private sources = new Map<string, DataSourceConfig>()
  private cache = new Map<string, any>()
  private listeners = new Map<string, Set<DataCallback>>()
  private timers = new Map<string, ReturnType<typeof setInterval>>()
  private wsConnections = new Map<string, WebSocket>()

  register(config: DataSourceConfig): void {
    this.sources.set(config.id, config)
    this.startSource(config)
  }

  unregister(id: string): void {
    this.stopSource(id)
    this.sources.delete(id)
    this.cache.delete(id)
    this.listeners.delete(id)
  }

  getData(id: string): any {
    return this.cache.get(id)
  }

  subscribe(id: string, callback: DataCallback): () => void {
    if (!this.listeners.has(id)) this.listeners.set(id, new Set())
    this.listeners.get(id)!.add(callback)
    return () => this.listeners.get(id)?.delete(callback)
  }

  private emit(id: string, data: any): void {
    this.cache.set(id, data)
    this.listeners.get(id)?.forEach(cb => {
      try { cb(data) } catch (e) { console.error(`[DataSource] Error in listener for "${id}":`, e) }
    })
  }

  private async startSource(config: DataSourceConfig): Promise<void> {
    switch (config.type) {
      case 'static':
        this.emit(config.id, config.config.data)
        break
      case 'api':
        await this.fetchApi(config)
        if (config.pollingInterval && config.pollingInterval > 0) {
          this.timers.set(config.id, setInterval(() => this.fetchApi(config), config.pollingInterval))
        }
        break
      case 'websocket':
        this.connectWebSocket(config)
        break
      case 'timer':
        this.startTimer(config)
        break
      case 'sse':
        this.connectSSE(config)
        break
    }
  }

  private stopSource(id: string): void {
    if (this.timers.has(id)) { clearInterval(this.timers.get(id)!); this.timers.delete(id) }
    if (this.wsConnections.has(id)) { this.wsConnections.get(id)!.close(); this.wsConnections.delete(id) }
  }

  private async fetchApi(config: DataSourceConfig): Promise<void> {
    try {
      const { url, method = 'GET', headers, body } = config.config
      const resp = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined })
      let data = await resp.json()
      if (config.config.dataPath) {
        const paths = config.config.dataPath.split('.')
        for (const p of paths) data = data?.[p]
      }
      if (config.transform) {
        data = this.transformData(data, config.transform)
      }
      this.emit(config.id, data)
    } catch (e) {
      console.error(`[DataSource] API fetch error for "${config.id}":`, e)
    }
  }

  private connectWebSocket(config: DataSourceConfig): void {
    try {
      const ws = new WebSocket(config.config.url)
      ws.onmessage = (event) => {
        let data = JSON.parse(event.data)
        if (config.config.dataPath) {
          const paths = config.config.dataPath.split('.')
          for (const p of paths) data = data?.[p]
        }
        this.emit(config.id, data)
      }
      ws.onerror = (e) => console.error(`[DataSource] WS error for "${config.id}":`, e)
      this.wsConnections.set(config.id, ws)
    } catch (e) {
      console.error(`[DataSource] WS connect error for "${config.id}":`, e)
    }
  }

  private connectSSE(config: DataSourceConfig): void {
    try {
      const es = new EventSource(config.config.url)
      es.onmessage = (event) => {
        let data = JSON.parse(event.data)
        if (config.config.dataPath) {
          const paths = config.config.dataPath.split('.')
          for (const p of paths) data = data?.[p]
        }
        this.emit(config.id, data)
      }
    } catch (e) {
      console.error(`[DataSource] SSE connect error for "${config.id}":`, e)
    }
  }

  private startTimer(config: DataSourceConfig): void {
    const interval = config.config.interval || 5000
    const generator = config.config.generator || 'random'
    const generate = () => {
      if (generator === 'random') return Math.random() * 100
      return Date.now()
    }
    this.emit(config.id, generate())
    this.timers.set(config.id, setInterval(() => this.emit(config.id, generate()), interval))
  }

  private transformData(data: any, transform: string): any {
    try {
      const fn = new Function('data', transform)
      return fn(data)
    } catch { return data }
  }

  destroy(): void {
    for (const id of this.sources.keys()) this.stopSource(id)
    this.sources.clear()
    this.cache.clear()
    this.listeners.clear()
  }
}

export const dataSourceManager = new DataSourceManager()
