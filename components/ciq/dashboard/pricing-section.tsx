'use client'

import { useMemo, useState } from 'react'
import { Activity, ArrowDownRight, ArrowUpRight, IndianRupee, Sparkles } from 'lucide-react'
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { AnalysisResult } from '@/lib/types'
import { GlassCard, chartTooltipStyle, inr } from '../primitives'

const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)']
const RANGES = [3, 6, 12] as const

export function PricingSection({ result }: { result: AnalysisResult }) {
  const [range, setRange] = useState<(typeof RANGES)[number]>(12)
  const [series, setSeries] = useState<string[]>([])
  const [highlighted, setHighlighted] = useState<string | null>(null)
  const [hoveredSeries, setHoveredSeries] = useState<string | null>(null)
  const activeSeries = hoveredSeries ?? highlighted
  const history = useMemo(() => result.price.history.slice(-range), [result.price.history, range])
  const allPrices = result.competitors.map((c) => c.price).sort((a, b) => a - b)
  const median = allPrices.length
    ? allPrices.length % 2 === 0
      ? (allPrices[allPrices.length / 2 - 1] + allPrices[allPrices.length / 2]) / 2
      : allPrices[Math.floor(allPrices.length / 2)]
    : null
  const avg = result.price.avgCompetitorPrice
  const gap = result.request.targetPrice - avg
  const forecastData = result.forecast.points.map((point) => ({
    ...point,
    bandLow: point.band?.[0],
    bandSpan: point.band ? point.band[1] - point.band[0] : undefined,
  }))
  const forecastsAvailable = result.forecast.points.filter((p) => p.actual !== undefined).length >= 3 && result.forecast.points.some((p) => p.forecast !== undefined)

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="dashboard-reveal scroll-mt-28">
      <div className="mb-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">03 / Pricing intelligence</p>
        <h2 id="pricing-title" className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">Find your price advantage</h2>
        <p className="mt-1 text-sm text-muted-foreground">Compare market price signals and see the range where you can compete.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.5fr_0.8fr]">
        <GlassCard className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div><h3 className="text-sm font-semibold">Competitor price history</h3><p className="text-xs text-muted-foreground">Monthly observed price points · target shown dashed</p></div>
            <div className="flex rounded-lg border border-border bg-black/10 p-0.5" role="group" aria-label="Price history date range">
              {RANGES.map((r) => <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)} className={`rounded-md px-3 py-1.5 text-[11px] transition ${range === r ? 'bg-primary/20 text-cyan' : 'text-muted-foreground hover:text-foreground'}`}>{r}M</button>)}
            </div>
          </div>
          <div className="mb-3 flex flex-wrap gap-2">{result.competitors.map((c, i) => <button type="button" key={c.asin} aria-pressed={!series.includes(c.asin)} onClick={() => { if (series.includes(c.asin)) { setSeries((current) => current.filter((x) => x !== c.asin)); setHighlighted((current) => current === c.asin ? null : current) } else { setSeries((current) => [...current, c.asin]); setHighlighted(c.asin) } }} className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] transition ${series.includes(c.asin) ? 'border-border opacity-40' : highlighted === c.asin ? 'border-cyan/50 bg-cyan/[0.1] text-cyan' : 'border-white/10 bg-white/[0.03]'}`}><span className="size-1.5 rounded-full" style={{ background: COLORS[i % 4] }} />{c.brand.split(' ')[0]}</button>)}</div>
          <div
            className="relative h-64 overflow-hidden rounded-xl sm:h-72"
            style={{ background: 'radial-gradient(260px circle at var(--cursor-x, 50%) var(--cursor-y, 50%), oklch(0.8 0.13 210 / 0.08), transparent 76%)' }}
            onPointerMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect()
              event.currentTarget.style.setProperty('--cursor-x', `${event.clientX - bounds.left}px`)
              event.currentTarget.style.setProperty('--cursor-y', `${event.clientY - bounds.top}px`)
            }}
            onPointerLeave={() => setHoveredSeries(null)}
          ><ResponsiveContainer width="100%" height="100%"><ComposedChart key={range} data={history} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} onMouseMove={(state) => {
            const activeKey = (state as unknown as { activePayload?: { dataKey?: unknown }[] }).activePayload?.find((item) => item.dataKey !== 'target')?.dataKey
            if (typeof activeKey === 'string') setHoveredSeries((current) => current === activeKey ? current : activeKey)
          }}>
            <CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false} /><XAxis dataKey="date" tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} axisLine={false} tickLine={false} width={52} tickFormatter={(v) => `₹${v}`} domain={['dataMin - 200', 'dataMax + 200']} />
            <Tooltip {...chartTooltipStyle} cursor={{ stroke: 'var(--cyan)', strokeWidth: 1.5, strokeDasharray: '3 4' }} labelFormatter={(label) => `Date · ${label}`} formatter={(v, name) => [inr(Number(v)), name]} /><ReferenceLine y={result.request.targetPrice} stroke="var(--foreground)" strokeDasharray="5 5" strokeOpacity={0.65} />
            {result.competitors.map((c, i) => <Line key={c.asin} type="monotone" dataKey={c.asin} name={c.brand} stroke={COLORS[i % 4]} strokeWidth={activeSeries === c.asin ? 3 : 2} strokeOpacity={activeSeries && activeSeries !== c.asin ? 0.32 : 1} dot={false} hide={series.includes(c.asin)} isAnimationActive animationDuration={850} activeDot={{ r: 5, fill: COLORS[i % 4], stroke: 'var(--cyan)', strokeWidth: 2, className: 'drop-shadow-[0_0_7px_var(--cyan)]' }} />)}
            <Line type="monotone" dataKey="target" name="Target price" stroke="var(--foreground)" strokeDasharray="5 5" strokeWidth={1.5} dot={false} />
          </ComposedChart></ResponsiveContainer></div>
          <div className="mt-2 flex flex-wrap gap-4 text-[10px] text-muted-foreground"><span className="flex items-center gap-1.5"><span className="h-px w-4 border-t border-dashed border-foreground"/>Target selling price</span><span className="flex items-center gap-1.5"><span className="h-px w-4 bg-cyan"/>Competitor observed prices</span></div>
        </GlassCard>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <GlassCard>
            <div className="flex items-center justify-between"><h3 className="text-xs uppercase tracking-wider text-muted-foreground">Target vs. market average</h3><IndianRupee className="size-4 text-cyan" /></div>
            <p className="mt-4 font-mono text-3xl font-semibold">{inr(result.request.targetPrice)}</p>
            <p className="mt-1 text-xs text-muted-foreground">Target price</p>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4"><span className="text-xs text-muted-foreground">Market average</span><span className="font-mono text-sm">{inr(avg)}</span></div>
            <div className={`mt-3 inline-flex items-center gap-1 text-xs ${gap <= 0 ? 'text-emerald' : 'text-amber'}`}>{gap <= 0 ? <ArrowDownRight className="size-3.5"/> : <ArrowUpRight className="size-3.5"/>}{inr(Math.abs(gap))} {gap <= 0 ? 'below' : 'above'} average</div>
          </GlassCard>
          <GlassCard>
            <h3 className="mb-4 text-xs uppercase tracking-wider text-muted-foreground">Price distribution</h3>
            <div className="relative h-3 rounded-full bg-gradient-to-r from-emerald/60 via-primary/70 to-violet/70">
              {median !== null && <span className="absolute -top-1.5 size-6 -translate-x-1/2 rounded-full border-2 border-background bg-cyan shadow-[0_0_14px_var(--cyan)]" style={{ left: `${Math.max(3,Math.min(97, ((median-result.price.lowestCompetitorPrice)/Math.max(1,result.price.highestCompetitorPrice-result.price.lowestCompetitorPrice))*100))}%` }} title={`Median ${inr(median)}`} />}
              <span className="absolute -top-1 h-5 w-1 rounded-full bg-foreground" style={{ left: `${Math.max(1,Math.min(99, ((result.request.targetPrice-result.price.lowestCompetitorPrice)/Math.max(1,result.price.highestCompetitorPrice-result.price.lowestCompetitorPrice))*100))}%` }} title="Your target" />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[10px] text-muted-foreground"><span>{inr(result.price.lowestCompetitorPrice)}</span><span>{inr(result.price.highestCompetitorPrice)}</span></div>
            <div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-lg bg-white/[0.03] p-3"><p className="font-mono text-lg">{inr(avg)}</p><p className="text-[10px] text-muted-foreground">Average</p></div><div className="rounded-lg bg-white/[0.03] p-3"><p className="font-mono text-lg">{median ? inr(median) : '—'}</p><p className="text-[10px] text-muted-foreground">Median</p></div></div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Suggested range <span className="font-mono text-emerald">{inr(result.price.suggestedMin)} – {inr(result.price.suggestedMax)}</span></p>
          </GlassCard>
        </div>
      </div>

      {forecastsAvailable && <GlassCard className="mt-4 border-violet/20">
        <div className="mb-3 flex items-start gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet/10 text-violet"><Sparkles className="size-4" /></span><div><h3 className="text-sm font-semibold">Price outlook · AI estimate</h3><p className="text-xs text-muted-foreground">Historical data is separated from uncertain projections. Not a guaranteed future price.</p></div></div>
        <div className="h-52"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={forecastData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}><defs><linearGradient id="ciqForecastBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--violet)" stopOpacity={0.3}/><stop offset="100%" stopColor="var(--violet)" stopOpacity={0.03}/></linearGradient></defs><CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false}/><XAxis dataKey="date" tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} axisLine={false} tickLine={false}/><YAxis tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} axisLine={false} tickLine={false} width={52} tickFormatter={(v) => `₹${v}`}/><Tooltip {...chartTooltipStyle} formatter={(v) => inr(Number(v))}/><Area dataKey="bandLow" stackId="interval" name="Estimated interval" stroke="none" fill="transparent" tooltipType="none"/><Area dataKey="bandSpan" stackId="interval" name="Estimated interval" stroke="none" fill="url(#ciqForecastBand)"/><Line dataKey="actual" name="Historical" stroke="var(--cyan)" strokeWidth={2} dot={false} isAnimationActive animationDuration={850}/><Line dataKey="forecast" name="AI estimate" stroke="var(--violet)" strokeWidth={2} strokeDasharray="5 4" dot={{ r: 3 }} isAnimationActive animationDuration={850}/></ComposedChart></ResponsiveContainer></div>
        <p className="flex items-center gap-2 text-[11px] text-muted-foreground"><Activity className="size-3.5 text-violet"/>Forecast confidence {result.forecast.confidenceLevel}% · {result.forecast.horizonDays}-day horizon · uncertainty increases with time</p>
      </GlassCard>}
    </section>
  )
}
