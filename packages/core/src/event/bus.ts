type EventHandler = (...args: any[]) => void

class EventBus {
  private handlers = new Map<string, Set<EventHandler>>()

  on(event: string, handler: EventHandler): () => void {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set())
    this.handlers.get(event)!.add(handler)
    return () => this.off(event, handler)
  }

  off(event: string, handler: EventHandler): void {
    this.handlers.get(event)?.delete(handler)
  }

  emit(event: string, ...args: any[]): void {
    this.handlers.get(event)?.forEach(fn => {
      try { fn(...args) } catch (e) { console.error(`[EventBus] Error in "${event}":`, e) }
    })
  }

  once(event: string, handler: EventHandler): () => void {
    const wrapper: EventHandler = (...args) => {
      handler(...args)
      this.off(event, wrapper)
    }
    return this.on(event, wrapper)
  }

  clear(): void {
    this.handlers.clear()
  }
}

export const eventBus = new EventBus()
