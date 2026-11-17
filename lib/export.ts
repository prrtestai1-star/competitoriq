import type { AnalysisResult } from './types'

function csvCell(value: string | number | boolean) {
  const s = String(value)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function exportComparisonCsv(result: AnalysisResult) {
  const header = ['ASIN', 'Product', 'Brand', 'Price (INR)', 'MRP (INR)', 'Gap vs target (INR)', 'Rating', 'Reviews', 'BSR', 'Fulfilment', 'Battery (h)', 'ANC', 'Warranty (months)', 'Features']
  const rows = result.competitors.map((c) => [
    c.asin, c.name, c.brand, c.price, c.mrp, c.price - result.request.targetPrice, c.rating, c.reviews, c.bsr, c.fulfilment, c.batteryHours, c.hasAnc ? 'Yes' : 'No', c.warrantyMonths, c.features.join('; '),
  ])
  const prefix = result.source === 'demo' ? [['DEMO DATA - not real market research']] : []
  const csv = [...prefix, header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `competitoriq-comparison-${result.id}.csv`
  a.click()
  URL.revokeObjectURL(url)
}
