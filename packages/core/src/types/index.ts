import type { Component } from 'vue'

// ═══ 物料定义 ═══

export interface MaterialDefinition {
  type: string
  name: string
  category: MaterialCategory
  icon: string
  thumbnail?: string
  defaultSize: { w: number; h: number }
  minSize?: { w: number; h: number }
  maxSize?: { w: number; h: number }
  propsSchema: PropSchema[]
  dataSchema?: DataFieldSchema[]
  component: Component | (() => Promise<Component>)
  supportedAnimations?: string[]
  defaultProps?: Record<string, any>
  defaultStyle?: Partial<WidgetStyle>
}

export type MaterialCategory =
  | 'base' | 'chart' | 'map' | 'data'
  | 'decoration' | 'panel' | 'card' | 'interact' | 'media' | 'custom'

// ═══ 属性 Schema ═══

export type PropSchema =
  | StringPropSchema
  | NumberPropSchema
  | BooleanPropSchema
  | ColorPropSchema
  | SelectPropSchema
  | ImagePropSchema
  | FontPropSchema
  | BorderPropSchema
  | ShadowPropSchema
  | PaddingPropSchema
  | GradientPropSchema
  | SliderPropSchema
  | CodePropSchema
  | JsonPropSchema
  | ArrayPropSchema
  | ObjectPropSchema

export interface BasePropSchema {
  key: string
  label: string
  group?: string
  defaultValue?: any
  required?: boolean
  description?: string
  visibleWhen?: VisibleCondition
}

export interface VisibleCondition {
  key: string
  operator: 'eq' | 'neq' | 'gt' | 'lt' | 'in' | 'contains'
  value: any
}

export interface StringPropSchema extends BasePropSchema {
  type: 'string' | 'textarea'
  placeholder?: string
  maxLength?: number
}

export interface NumberPropSchema extends BasePropSchema {
  type: 'number'
  min?: number
  max?: number
  step?: number
  unit?: string
}

export interface BooleanPropSchema extends BasePropSchema {
  type: 'boolean'
}

export interface ColorPropSchema extends BasePropSchema {
  type: 'color'
  showAlpha?: boolean
}

export interface SelectPropSchema extends BasePropSchema {
  type: 'select'
  options: { label: string; value: any }[]
  multiple?: boolean
}

export interface ImagePropSchema extends BasePropSchema {
  type: 'image'
  accept?: string
}

export interface FontPropSchema extends BasePropSchema {
  type: 'font'
}

export interface BorderPropSchema extends BasePropSchema {
  type: 'border'
}

export interface ShadowPropSchema extends BasePropSchema {
  type: 'shadow'
}

export interface PaddingPropSchema extends BasePropSchema {
  type: 'padding'
}

export interface GradientPropSchema extends BasePropSchema {
  type: 'gradient'
}

export interface SliderPropSchema extends BasePropSchema {
  type: 'slider'
  min: number
  max: number
  step?: number
  unit?: string
}

export interface CodePropSchema extends BasePropSchema {
  type: 'code'
  language?: string
}

export interface JsonPropSchema extends BasePropSchema {
  type: 'json'
}

export interface ArrayPropSchema extends BasePropSchema {
  type: 'array'
  itemSchema: PropSchema
}

export interface ObjectPropSchema extends BasePropSchema {
  type: 'object'
  fields: PropSchema[]
}

// ═══ 数据源字段 ═══

export interface DataFieldSchema {
  field: string
  label: string
  type: 'string' | 'number' | 'boolean' | 'array' | 'object'
  required?: boolean
  description?: string
  defaultValue?: any
}

// ═══ 项目配置 ═══

export interface BigscreenProject {
  meta: ProjectMeta
  canvas: CanvasConfig
  theme: string
  pages: PageConfig[]
  dialogs: DialogConfig[]
  globalVariables: VariableConfig[]
  globalDataSources: DataSourceConfig[]
  globalStyles: GlobalStyles
  menu: MenuConfig
}

export interface ProjectMeta {
  name: string
  description?: string
  author?: string
  version: string
  createdAt: string
  updatedAt: string
}

export interface CanvasConfig {
  width: number
  height: number
  columns: number
  rowHeight: number
  backgroundColor: string
  backgroundImage?: string
  backgroundSize: string
  fontFamily: string
  fitMode: 'vw' | 'scale' | 'rem' | 'none'
  showGrid?: boolean
  showRuler?: boolean
}

export interface PageConfig {
  id: string
  name: string
  path: string
  icon?: string
  canvas?: Partial<CanvasConfig>
  widgets: WidgetInstance[]
  pageVariables?: VariableConfig[]
  pageDataSources?: DataSourceConfig[]
  enterAnimation?: string
  autoRedirect?: number
  order: number
}

export interface DialogConfig {
  id: string
  name: string
  trigger: DialogTrigger
  style: DialogStyle
  widgets: WidgetInstance[]
  dataSources?: DataSourceConfig[]
  params?: DialogParam[]
}

export interface DialogTrigger {
  type: 'widgetClick' | 'timer' | 'variable' | 'global' | 'dataCondition' | 'manual'
  source?: string
  condition?: ConditionConfig
  timer?: number
}

export interface ConditionConfig {
  variable: string
  operator: 'eq' | 'neq' | 'gt' | 'lt' | 'gte' | 'lte' | 'contains'
  value: any
}

export interface DialogStyle {
  width: number
  height: number
  position: 'center' | 'top' | 'bottom' | 'custom'
  customPosition?: { x: number; y: number }
  backgroundColor: string
  borderRadius: number
  boxShadow: string
  overlay: boolean
  overlayColor: string
  closeable: boolean
  closeOnClickOutside: boolean
  animation: 'fade' | 'slide-up' | 'slide-down' | 'zoom' | 'flip'
}

export interface DialogParam {
  name: string
  type: string
  defaultValue: any
  description?: string
}

// ═══ 菜单 ═══

export interface MenuConfig {
  enabled: boolean
  position: 'top' | 'left' | 'right' | 'hidden'
  style: 'tab' | 'sidebar' | 'breadcrumb' | 'icon' | 'custom'
  items: MenuItem[]
  appearance: MenuAppearance
}

export interface MenuItem {
  id: string
  pageId: string
  label: string
  icon?: string
  children?: MenuItem[]
  hidden?: boolean
  badge?: string | number
}

export interface MenuAppearance {
  backgroundColor: string
  textColor: string
  activeColor: string
  fontSize: number
  height: number
  iconSize: number
}

// ═══ 物料实例 ═══

export interface WidgetInstance {
  id: string
  type: string
  grid: GridPosition
  props: Record<string, any>
  style: WidgetStyle
  visible: boolean
  locked: boolean
  dataBinding?: DataBindingConfig
  animations: AnimationConfig[]
  events: WidgetEventConfig[]
  className?: string
  remark?: string
}

export interface GridPosition {
  x: number
  y: number
  w: number
  h: number
  minW?: number
  minH?: number
  maxW?: number
  maxH?: number
  locked?: boolean
}

export interface WidgetStyle {
  opacity?: number
  zIndex?: number
  transform?: string
  filter?: string
  borderRadius?: number
  backgroundColor?: string
  border?: string
  boxShadow?: string
  padding?: [number, number, number, number]
  margin?: [number, number, number, number]
  overflow?: 'visible' | 'hidden' | 'auto'
  cursor?: string
}

// ═══ 数据源 ═══

export interface DataSourceConfig {
  id: string
  name: string
  type: 'static' | 'api' | 'websocket' | 'sse' | 'timer' | 'mqtt'
  config: Record<string, any>
  pollingInterval?: number
  transform?: string
  cachedData?: any
}

export interface DataBindingConfig {
  sourceId: string
  fieldMap: Record<string, string>
  autoRefresh: boolean
}

// ═══ 动画 ═══

export interface AnimationConfig {
  type: 'entrance' | 'exit' | 'emphasis' | 'loop' | 'path'
  preset: string
  duration: number
  delay: number
  easing: string
  iterationCount: number
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse'
  fillMode?: 'none' | 'forwards' | 'backwards' | 'both'
  trigger?: 'onLoad' | 'onVisible' | 'onDataChange' | 'onClick' | 'onHover'
  customKeyframes?: string
}

// ═══ 事件 ═══

export interface WidgetEventConfig {
  trigger: 'click' | 'dblclick' | 'hover' | 'rightClick'
  actions: ActionConfig[]
}

export interface ActionConfig {
  type: 'openLink' | 'filterData' | 'switchVisible' | 'setVariable'
    | 'openDialog' | 'closeDialog' | 'navigatePage' | 'sendMessage'
    | 'playAnimation' | 'customScript'
  config: Record<string, any>
}

// ═══ 变量 ═══

export interface VariableConfig {
  name: string
  type: 'string' | 'number' | 'boolean' | 'array' | 'object'
  defaultValue: any
  description?: string
}

// ═══ 全局样式 ═══

export interface GlobalStyles {
  [key: string]: string | number
}

// ═══ 主题 ═══

export interface ThemePreset {
  id: string
  name: string
  description?: string
  colors: ThemeColors
  fonts?: ThemeFonts
}

export interface ThemeColors {
  primary: string
  primaryLight: string
  primaryDark: string
  primaryAlpha: string
  success: string
  warning: string
  danger: string
  info: string
  bgPage: string
  bgPanel: string
  bgCard: string
  bgHover: string
  textPrimary: string
  textSecondary: string
  textTertiary: string
  textAccent: string
  borderColor: string
  chartPalette: string[]
}

export interface ThemeFonts {
  family: string
  numberFamily: string
}

// ═══ 模板 ═══

export interface BigscreenTemplate {
  id: string
  name: string
  description: string
  category: 'monitor' | 'exhibition' | 'command' | 'dashboard' | 'custom'
  thumbnail: string
  tags: string[]
  config: BigscreenProject
  customizable?: TemplateCustomizable
}

export interface TemplateCustomizable {
  colors?: { key: string; label: string; type: 'color' | 'gradient'; defaultValue: string }[]
  fonts?: { key: string; label: string; options: { label: string; value: string }[]; defaultValue: string }[]
  images?: { key: string; label: string; defaultValue: string }[]
  texts?: { key: string; label: string; defaultValue: string }[]
}
