export function formatNumber(num: number, decimals = 0): string {
  if (num >= 100000000) return (num / 100000000).toFixed(decimals) + '亿'
  if (num >= 10000) return (num / 10000).toFixed(decimals) + '万'
  return num.toFixed(decimals)
}

export function formatPercent(value: number, total: number): string {
  if (total === 0) return '0%'
  return ((value / total) * 100).toFixed(1) + '%'
}
