'use client'

import { Globe2, Target, ShieldAlert, CalendarRange } from 'lucide-react'
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { AnalysisResult } from '@/lib/types'
import { BulletList, CardTitle, GlassCard, SectionHeader, TrendIcon, chartTooltipStyle } from '../primitives'

export function MarketSection({ data, demo }: { data: AnalysisResult['market']; demo: boolean }) {
  const peak = Math.max(...data.seasonality.map((s) => s.index))
  return (
    <section aria-labelledby="market">
      <SectionHeader
        id="market"
        index="06"
        icon={Globe2}
        title="Market Intelligence"
        description="Demand indicators, category trends and seasonal patterns for your segment."
        demo={demo}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.demand.map((d) => (
          <GlassCard key={d.label} className="p-5">
            <p className="text-xs text-muted-foreground">{d.label}</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums">{d.value}</span>
              <TrendIcon trend={d.trend} />
            </div>
            <p className="text-xs text-muted-foreground">{d.note}</p>
          </GlassCard>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <CardTitle icon={CalendarRange}>Seasonality index</CardTitle>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.seasonality} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...chartTooltipStyle} cursor={{ fill: 'oklch(1 0 0 / 0.04)' }} />
                <Bar dataKey="index" name="Demand index" radius={[6, 6, 0, 0]}>
                  {data.seasonality.map((s) => (
                    <Cell key={s.month} fill={s.index >= peak - 8 ? 'var(--cyan)' : 'var(--primary)'} fillOpacity={s.index >= peak - 8 ? 1 : 0.55} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Highlighted bars mark peak demand months (index 100 = peak).</p>
        </GlassCard>

        <GlassCard>
          <CardTitle>Category trends</CardTitle>
          <ul className="flex flex-col gap-4">
            {data.trends.map((t) => (
              <li key={t.title} className="flex gap-3">
                <TrendIcon trend={t.trend} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">{t.title}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{t.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="border-emerald/25 lg:col-span-1">
          <CardTitle icon={Target}>Opportunities</CardTitle>
          <BulletList items={data.opportunities} tone="emerald" />
        </GlassCard>
        <GlassCard className="border-destructive/25 lg:col-span-2">
          <CardTitle icon={ShieldAlert}>Threats</CardTitle>
          <BulletList items={data.threats} tone="destructive" />
        </GlassCard>
      </div>
    </section>
  )
}
