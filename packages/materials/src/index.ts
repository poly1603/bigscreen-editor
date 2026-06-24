import { materialRegistry } from '@bigscreen/core'

// ═══ Base (12) ═══
import textDef from './base/text/index'
import imageDef from './base/image/index'
import datetimeDef from './base/datetime/index'
import iconDef from './base/icon/index'
import dividerDef from './base/divider/index'
import marqueeDef from './base/marquee/index'
import videoDef from './base/video/index'
import iframeDef from './base/iframe/index'
import qrcodeDef from './base/qrcode/index'
import spacerDef from './base/spacer/index'
import watermarkDef from './base/watermark/index'

// ═══ Chart (12) ═══
import barChartDef from './chart/bar-chart/index'
import lineChartDef from './chart/line-chart/index'
import pieChartDef from './chart/pie-chart/index'
import gaugeChartDef from './chart/gauge-chart/index'
import funnelChartDef from './chart/funnel-chart/index'
import radarChartDef from './chart/radar-chart/index'
import scatterChartDef from './chart/scatter-chart/index'
import customEchartsDef from './chart/custom-echarts/index'
import heatmapChartDef from './chart/heatmap-chart/index'
import treemapChartDef from './chart/treemap-chart/index'
import sunburstChartDef from './chart/sunburst-chart/index'
import sankeyChartDef from './chart/sankey-chart/index'
import graphChartDef from './chart/graph-chart/index'

// ═══ Data (10) ═══
import numberDef from './data/number/index'
import statisticCardDef from './data/statistic-card/index'
import tableDef from './data/table/index'
import progressDef from './data/progress/index'
import rankListDef from './data/rank-list/index'
import waterLevelDef from './data/water-level/index'
import ringProgressDef from './data/ring-progress/index'
import percentageBarDef from './data/percentage-bar/index'
import comparisonBarDef from './data/comparison-bar/index'
import listDef from './data/list/index'
import tabsDataDef from './data/tabs-data/index'

// ═══ Decoration (12) ═══
import border01Def from './decoration/border-01/index'
import border02Def from './decoration/border-02/index'
import border03Def from './decoration/border-03/index'
import border04Def from './decoration/border-04/index'
import decoration01Def from './decoration/decoration-01/index'
import decoration02Def from './decoration/decoration-02/index'
import title01Def from './decoration/title-01/index'
import title02Def from './decoration/title-02/index'
import bgPanelDef from './decoration/bg-panel/index'
import bgGlowDef from './decoration/bg-glow/index'
import bgGridDef from './decoration/bg-grid/index'
import bgParticleDef from './decoration/bg-particle/index'

// ═══ Panel (3) ═══
import panelBaseDef from './panel/panel-base/index'
import panelTabsDef from './panel/panel-tabs/index'
import panelCardDef from './panel/panel-card/index'

// ═══ Card (7) ═══
import cardStatDef from './card/card-stat/index'
import cardRankingDef from './card/card-ranking/index'
import cardAlertDef from './card/card-alert/index'
import cardInfoDef from './card/card-info/index'
import cardWeatherDef from './card/card-weather/index'
import cardDeviceDef from './card/card-device/index'
import cardPersonDef from './card/card-person/index'
import cardMiniChartDef from './card/card-mini-chart/index'

// ═══ Interact (6) ═══
import tabSwitchDef from './interact/tab-switch/index'
import buttonDef from './interact/button/index'
import dropdownDef from './interact/dropdown/index'
import searchBoxDef from './interact/search-box/index'
import filterBarDef from './interact/filter-bar/index'

const allMaterials = [
  // Base (11)
  textDef, imageDef, datetimeDef, iconDef, dividerDef, marqueeDef, videoDef, iframeDef, qrcodeDef, spacerDef, watermarkDef,
  // Chart (13)
  barChartDef, lineChartDef, pieChartDef, gaugeChartDef, funnelChartDef, radarChartDef, scatterChartDef,
  customEchartsDef, heatmapChartDef, treemapChartDef, sunburstChartDef, sankeyChartDef, graphChartDef,
  // Data (11)
  numberDef, statisticCardDef, tableDef, progressDef, rankListDef, waterLevelDef, ringProgressDef,
  percentageBarDef, comparisonBarDef, listDef, tabsDataDef,
  // Decoration (12)
  border01Def, border02Def, border03Def, border04Def, decoration01Def, decoration02Def,
  title01Def, title02Def, bgPanelDef, bgGlowDef, bgGridDef, bgParticleDef,
  // Panel (3)
  panelBaseDef, panelTabsDef, panelCardDef,
  // Card (8)
  cardStatDef, cardRankingDef, cardAlertDef, cardInfoDef, cardWeatherDef, cardDeviceDef, cardPersonDef, cardMiniChartDef,
  // Interact (5)
  tabSwitchDef, buttonDef, dropdownDef, searchBoxDef, filterBarDef,
]

export function registerAllMaterials(): void {
  materialRegistry.registerMany(allMaterials)
}

export { allMaterials }
export { materialRegistry } from '@bigscreen/core'
