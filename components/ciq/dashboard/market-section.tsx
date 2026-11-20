'use client'

import { useMemo, useState } from 'react'
import { ArrowDownUp, Search, Star, TableProperties } from 'lucide-react'
import { CartesianGrid, Cell, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from 'recharts'
import type { AnalysisResult, Competitor } from '@/lib/types'
import { GlassCard, chartTooltipStyle, inr } from '../primitives'

const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)']
type SortKey = 'price' | 'rating' | 'reviews'

export function MarketSection({ result }: { result: AnalysisResult }) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('price')
  const [ascending, setAscending] = useState(true)
  const features = [...new Set(result.competitors.flatMap((c) => c.features.map((f) => f.toLowerCase())))].slice(0, 6)
  const rows = useMemo(() => {
    const found = result.competitors.filter((c) => `${c.name} ${c.brand} ${c.asin}`.toLowerCase().includes(query.toLowerCase()))
    return [...found].sort((a, b) => (ascending ? 1 : -1) * (a[sort] - b[sort]))
  }, [result.competitors, query, sort, ascending])

  const scatter = result.competitors.map((c, index) => ({ ...c, fill: COLORS[index % COLORS.length] }))
  const toggleSort = (key: SortKey) => {
    if (sort === key) setAscending((v) => !v)
    else { setSort(key); setAscending(true) }
  }

  return (
    <section id="market" aria-labelledby="market-title" className="dashboard-reveal scroll-mt-28">
      <div className="mb-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">02 / Market intelligence</p>
        <h2 id="market-title" className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">Map the competitive field</h2>
        <p className="mt-1 text-sm text-muted-foreground">Compare live-positioning signals, listing strength and product capabilities.</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.85fr]">
        <GlassCard className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold"><TableProperties className="size-4 text-cyan" />Competitor directory <span className="font-mono text-xs text-muted-foreground">{rows.length}</span></h3>
            <label className="relative block w-full sm:w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <span className="sr-only">Search competitors</span>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name or ASIN" className="w-full rounded-lg border border-input bg-white/[0.03] py-2 pl-9 pr-3 text-xs outline-none transition focus:border-primary/50" />
            </label>
          </div>
          <div className="max-h-[390px] overflow-auto rounded-xl">
            <table className="w-full min-w-[620px] text-left text-xs">
              <caption className="sr-only">Searchable competitor price, rating and review table. Demo data.</caption>
              <thead className="sticky top-0 z-10 bg-[#111827]/95 backdrop-blur-xl"><tr className="border-y border-border text-[10px] uppercase tracking-wider text-muted-foreground">
                <th scope="col" className="py-3 pr-3 font-medium">Competitor</th>
                {(['price', 'rating', 'reviews'] as const).map((key) => <th key={key} scope="col" className="px-3 py-3 text-right font-medium"><button type="button" onClick={() => toggleSort(key)} className="inline-flex items-center gap-1 hover:text-foreground">{key}<ArrowDownUp className="size-3" aria-label={`Sort by ${key}`} />{sort === key && <span aria-hidden="true">{ascending ? '↑' : '↓'}</span>}</button></th>)}
                <th scope="col" className="px-3 py-3 text-right font-medium">BSR</th><th scope="col" className="pl-3 py-3 font-medium">Fulfilment</th>
              </tr></thead>
              <tbody key={`${sort}-${ascending}-${query}`} className="dashboard-sort-rows">{rows.map((c, index) => <CompetitorRow key={c.asin} competitor={c} index={index} />)}</tbody>
            </table>
            {rows.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No competitors match this search.</p>}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-2"><h3 className="text-sm font-semibold">Price × rating map</h3><p className="text-xs text-muted-foreground">Bubble size indicates review volume</p></div>
          <div className="h-64">
            {scatter.length ? <ResponsiveContainer width="100%" height="100%"><ScatterChart margin={{ top: 16, right: 14, bottom: 4, left: 0 }}>
              <CartesianGrid stroke="oklch(1 0 0 / 0.06)" />
              <XAxis type="number" dataKey="price" name="Price" tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} tickFormatter={(v) => `₹${v}`} axisLine={false} tickLine={false} domain={['dataMin - 300', 'dataMax + 300']} />
              <YAxis type="number" dataKey="rating" name="Rating" domain={[3, 5]} tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <ZAxis type="number" dataKey="reviews" range={[50, 450]} name="Reviews" />
              <Tooltip {...chartTooltipStyle} cursor={{ strokeDasharray: '3 3' }} formatter={(v, name) => name === 'Price' ? inr(Number(v)) : Number(v).toLocaleString('en-IN')} />
              <Scatter data={scatter} fill="var(--primary)">{scatter.map((c) => <Cell key={c.asin} fill={c.fill} />)}</Scatter>
            </ScatterChart></ResponsiveContainer> : <p className="grid h-full place-items-center text-sm text-muted-foreground">Data unavailable</p>}
          </div>
          <ul className="flex flex-wrap gap-x-3 gap-y-1">{scatter.map((c) => <li key={c.asin} className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="size-2 rounded-full" style={{ background: c.fill }} />{c.brand}</li>)}</ul>
        </GlassCard>
      </div>

      <GlassCard className="mt-4 overflow-x-auto">
        <h3 className="mb-4 text-sm font-semibold">Feature comparison</h3>
        <table className="w-full min-w-[620px] text-xs">
          <caption className="sr-only">Feature coverage by competitor</caption>
          <thead><tr><th scope="col" className="pb-3 text-left font-medium text-muted-foreground">Capability</th><th scope="col" className="pb-3 text-center font-medium text-primary">Your product</th>{result.competitors.map((c, i) => <th key={c.asin} scope="col" className="pb-3 text-center font-medium" style={{ color: COLORS[i % 4] }}>{c.brand.split(' ')[0]}</th>)}</tr></thead>
          <tbody>{features.map((feature) => <tr key={feature} className="feature-comparison-row border-t border-border"><th scope="row" className="py-2.5 text-left font-normal capitalize">{feature}</th><td className="text-center"><FeatureCell has={true} /></td>{result.competitors.map((c) => <td key={c.asin} className="text-center"><FeatureCell has={c.features.some((f) => f.toLowerCase() === feature)} /></td>)}</tr>)}</tbody>
        </table>
      </GlassCard>
    </section>
  )
}

function CompetitorRow({ competitor: c, index }: { competitor: Competitor; index: number }) {
  const gap = c.price
  return <tr className="competitor-row border-b border-border/70 last:border-0 hover:bg-white/[0.025]">
    <th scope="row" className="py-3 pr-3 font-medium"><span className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ background: COLORS[index % 4] }} /><span>{c.name}<span className="mt-0.5 block font-mono text-[10px] font-normal text-muted-foreground">{c.asin}</span></span></span></th>
    <td className="px-3 py-3 text-right font-mono tabular-nums">{inr(gap)}</td>
    <td className="px-3 py-3 text-right"><span className="inline-flex items-center justify-end gap-1"><Star className="size-3 fill-amber text-amber" />{c.rating.toFixed(1)}</span></td>
    <td className="px-3 py-3 text-right font-mono tabular-nums">{c.reviews.toLocaleString('en-IN')}</td>
    <td className="px-3 py-3 text-right font-mono tabular-nums">#{c.bsr}</td>
    <td className="pl-3 py-3 text-muted-foreground">{c.fulfilment}</td>
  </tr>
}

function FeatureCell({ has }: { has: boolean }) {
  return has ? <span className="mx-auto inline-block size-1.5 rounded-full bg-emerald" aria-label="Included" /> : <span className="text-muted-foreground/50" aria-label="Not included">—</span>
}
