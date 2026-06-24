import { eventBus } from '@bigscreen/core'
import type { ActionConfig } from '@bigscreen/core'

export function executeAction(action: ActionConfig, context: Record<string, any> = {}): void {
  switch (action.type) {
    case 'openLink':
      window.open(action.config.url, action.config.target || '_blank')
      break
    case 'navigatePage':
      eventBus.emit('page:switch', action.config.pageId)
      break
    case 'openDialog':
      eventBus.emit('dialog:open', action.config.dialogId, action.config.params || {})
      break
    case 'closeDialog':
      eventBus.emit('dialog:close', action.config.dialogId)
      break
    case 'setVariable':
      eventBus.emit('variable:set', action.config.name, action.config.value)
      break
    case 'switchVisible':
      eventBus.emit('widget:toggle-visible', action.config.widgetId, action.config.visible)
      break
    case 'playAnimation':
      eventBus.emit('widget:play-animation', action.config.widgetId, action.config.animation)
      break
    case 'filterData':
      eventBus.emit('data:filter', action.config.sourceId, action.config.filter)
      break
    case 'sendMessage':
      eventBus.emit('message:send', action.config.channel, action.config.message)
      break
    case 'customScript':
      try {
        const fn = new Function('context', 'eventBus', action.config.script)
        fn(context, eventBus)
      } catch (e) {
        console.error('[Interact] Custom script error:', e)
      }
      break
  }
}

export function executeActions(actions: ActionConfig[], context: Record<string, any> = {}): void {
  actions.forEach(action => executeAction(action, context))
}
