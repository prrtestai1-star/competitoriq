'use client'

import { Info, TrendingUp } from 'lucide-react'
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { AnalysisResult } from '@/lib/types'
import { BulletList, CardTitle, GlassCard, SectionHeader, chartTooltipStyle, inr } from '../primitives'

export function ForecastSection({ data, demo }: { data: AnalysisResult['forecast']; demo: boolean }) {
  const lastActual = [...data.points].reverse().find((p) => p.actual !== undefined)
  const projected = data.points.filter((p) => p.actual === undefined)
  const final = projected[projected.length - 1]

  return (
    <section aria-labelledby="forecast">
      <SectionHeader
        id="forecast"
        index="05"
        icon={TrendingUp}
        title="Future Price Outlook"
        description="AI-estimated market price trajectory. Forecasts are probabilistic estimates, never guaranteed prices."
        demo={demo}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <CardTitle>Average competitor price: actual vs. forecast</CardTitle>
            <span className="rounded-full border border-violet/40 bg-violet/10 px-2.5 py-1 font-mono text-[11px] text-violet">
              {data.horizonDays}-day horizon · {data.confidenceLevel}% interval
            </span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data.points} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="band" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--violet)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--violet)" stopOpacity={0.08} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${v}`}
                  width={56}
                  domain={['dataMin - 150', 'dataMax + 150']}
                />
                <Tooltip
                  {...chartTooltipStyle}
                  formatter={(value, name) =>
                    Array.isArray(value) ? [`${inr(value[0])} – ${inr(value[1])}`, name] : [inr(Number(value)), name]
                  }
                />
                {lastActual && (
                  <ReferenceLine
                    x={lastActual.date}
                    stroke="oklch(1 0 0 / 0.3)"
                    strokeDasharray="3 3"
                    label={{ value: 'Today', fill: 'var(--muted-foreground)', fontSize: 11, position: 'insideTopRight' }}
                  />
                )}
                <Area type="monotone" dataKey="band" name="Confidence interval" stroke="none" fill="url(#band)" />
                <Line type="monotone" dataKey="actual" name="Actual (historical)" stroke="var(--cyan)" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line
                  type="monotone"
                  dataKey="forecast"
                  name="AI estimate"
                  stroke="var(--violet)"
                  strokeWidth={2.5}
                  strokeDasharray="6 4"
                  dot={{ r: 3 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-5 bg-cyan" aria-hidden="true" /> Actual historical data
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-5 border-t-2 border-dashed border-violet" aria-hidden="true" /> AI-generated estimate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-sm bg-violet/30" aria-hidden="true" /> {data.confidenceLevel}% confidence interval
            </span>
          </p>
        </GlassCard>

        <div className="flex flex-col gap-4">
          {final?.band && (
            <GlassCard>
              <CardTitle>Estimated range at horizon</CardTitle>
              <p className="font-mono text-2xl font-semibold tabular-nums">
                {inr(final.band[0])} – {inr(final.band[1])}
              </p>
              <p className="text-sm text-muted-foreground">
                Central estimate {inr(final.forecast ?? 0)} by {final.date}
              </p>
            </GlassCard>
          )}
          <GlassCard>
            <CardTitle>Model</CardTitle>
            <p className="text-sm text-foreground/85">{data.method}</p>
          </GlassCard>
          <GlassCard className="border-amber/30 bg-amber/[0.04]">
            <CardTitle icon={Info}>Important</CardTitle>
            <BulletList items={data.notes} tone="amber" />
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
