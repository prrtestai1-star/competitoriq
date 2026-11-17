'use client'

import { useState } from 'react'
import { IndianRupee } from 'lucide-react'
import { CartesianGrid, Legend, Line, LineChart, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { AnalysisResult } from '@/lib/types'
import { cn } from '@/lib/utils'
import { CardTitle, GlassCard, SectionHeader, chartTooltipStyle, inr } from '../primitives'

const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)']

export function PriceSection({
  price,
  competitors,
  targetPrice,
  demo,
}: {
  price: AnalysisResult['price']
  competitors: AnalysisResult['competitors']
  targetPrice: number
  demo: boolean
}) {
  const [hidden, setHidden] = useState<string[]>([])
  const toggle = (key: string) => setHidden((h) => (h.includes(key) ? h.filter((k) => k !== key) : [...h, key]))

  const gap = targetPrice - price.avgCompetitorPrice
  const gapPct = Math.round((gap / price.avgCompetitorPrice) * 100)
  const span = price.highestCompetitorPrice - price.lowestCompetitorPrice || 1
  const pos = (v: number) => `${Math.min(100, Math.max(0, ((v - price.lowestCompetitorPrice) / span) * 100))}%`

  return (
    <section aria-labelledby="price">
      <SectionHeader
        id="price"
        index="04"
        icon={IndianRupee}
        title="Price Intelligence"
        description="12-month competitor price history against your target price, with a suggested competitive range."
        demo={demo}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <CardTitle>Historical price comparison</CardTitle>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Toggle series">
              {competitors.map((c, i) => (
                <button
                  key={c.asin}
                  type="button"
                  onClick={() => toggle(c.asin)}
                  aria-pressed={!hidden.includes(c.asin)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition',
                    hidden.includes(c.asin) ? 'border-border text-muted-foreground opacity-60' : 'border-white/15 bg-white/5',
                  )}
                >
                  <span className="size-2 rounded-full" style={{ background: COLORS[i % 4] }} aria-hidden="true" />
                  {c.name.split(' ').slice(0, 2).join(' ')}
                </button>
              ))}
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={price.history} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${v}`}
                  width={56}
                  domain={['dataMin - 200', 'dataMax + 200']}
                />
                <ReferenceArea y1={price.suggestedMin} y2={price.suggestedMax} fill="var(--emerald)" fillOpacity={0.08} />
                <Tooltip {...chartTooltipStyle} formatter={(v) => inr(Number(v))} />
                <Legend wrapperStyle={{ display: 'none' }} />
                {competitors.map((c, i) => (
                  <Line
                    key={c.asin}
                    type="monotone"
                    dataKey={c.asin}
                    name={c.name}
                    stroke={COLORS[i % 4]}
                    strokeWidth={2}
                    dot={false}
                    hide={hidden.includes(c.asin)}
                    activeDot={{ r: 4 }}
                  />
                ))}
                <Line
                  type="monotone"
                  dataKey="target"
                  name="Your target"
                  stroke="var(--foreground)"
                  strokeDasharray="6 4"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-5 border-t-2 border-dashed border-foreground" aria-hidden="true" /> Your target price
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-sm bg-emerald/25" aria-hidden="true" /> Suggested competitive range
            </span>
          </p>
        </GlassCard>

        <div className="flex flex-col gap-4">
          <GlassCard>
            <CardTitle>Price gap</CardTitle>
            <p className={cn('font-mono text-3xl font-semibold tabular-nums', gap > 0 ? 'text-amber' : 'text-emerald')}>
              {gap > 0 ? '+' : ''}
              {inr(gap)}
            </p>
            <p className="text-sm text-muted-foreground">
              {Math.abs(gapPct)}% {gap > 0 ? 'above' : 'below'} the average competitor price of {inr(price.avgCompetitorPrice)}
            </p>
          </GlassCard>

          <GlassCard>
            <CardTitle>Price positioning</CardTitle>
            <div className="relative mt-6 h-2 rounded-full bg-gradient-to-r from-emerald/50 via-primary/50 to-violet/60">
              <div
                className="absolute -top-1 h-4 rounded bg-emerald/40 ring-1 ring-emerald"
                style={{ left: pos(price.suggestedMin), width: `calc(${pos(price.suggestedMax)} - ${pos(price.suggestedMin)})` }}
                aria-hidden="true"
              />
              <div
                className="absolute -top-2 size-6 -translate-x-1/2 rounded-full border-2 border-background bg-foreground shadow-[0_0_14px_var(--cyan)]"
                style={{ left: pos(targetPrice) }}
                aria-hidden="true"
              />
            </div>
            <div className="mt-3 flex justify-between font-mono text-xs text-muted-foreground">
              <span>{inr(price.lowestCompetitorPrice)}</span>
              <span>{inr(price.highestCompetitorPrice)}</span>
            </div>
            <p className="mt-3 text-sm text-foreground/85">{price.positioning}</p>
          </GlassCard>

          <GlassCard className="border-emerald/30">
            <CardTitle>Suggested price range</CardTitle>
            <p className="font-mono text-2xl font-semibold tabular-nums text-emerald">
              {inr(price.suggestedMin)} – {inr(price.suggestedMax)}
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
