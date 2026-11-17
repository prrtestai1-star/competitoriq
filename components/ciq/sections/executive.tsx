import { Gauge, ShieldCheck, Database } from 'lucide-react'
import type { AnalysisResult, Verdict } from '@/lib/types'
import { cn } from '@/lib/utils'
import { GlassCard, MetricBar, ScoreRing, SectionHeader } from '../primitives'

const VERDICT_STYLE: Record<Verdict, string> = {
  'Good Opportunity': 'border-emerald/40 bg-emerald/10 text-emerald',
  'Moderate Opportunity': 'border-amber/40 bg-amber/10 text-amber',
  Avoid: 'border-destructive/40 bg-destructive/10 text-destructive',
}

export function ExecutiveSection({ data, demo }: { data: AnalysisResult['executive']; demo: boolean }) {
  return (
    <section aria-labelledby="executive">
      <SectionHeader
        id="executive"
        index="01"
        icon={Gauge}
        title="Executive Intelligence"
        description="Top-line opportunity assessment combining market, competition and product signals."
        demo={demo}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard className="flex flex-col items-center justify-center gap-4 text-center lg:row-span-2">
          <ScoreRing value={data.opportunityScore} size={180} label="Opportunity score" color="var(--primary)" />
          <span
            className={cn(
              'inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-semibold',
              VERDICT_STYLE[data.verdict],
            )}
          >
            AI verdict: {data.verdict}
          </span>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{data.verdictSummary}</p>
        </GlassCard>

        <GlassCard className="flex flex-col gap-5 lg:col-span-2">
          <MetricBar label="Market attractiveness" value={data.marketAttractiveness} color="var(--emerald)" hint="Demand, growth & margin potential" />
          <MetricBar
            label="Competitive intensity"
            value={data.competitiveIntensity}
            color="var(--amber)"
            hint="Higher means harder to win share"
          />
          <MetricBar label="Product viability" value={data.productViability} color="var(--cyan)" hint="Feature fit vs. customer needs" />
        </GlassCard>

        <GlassCard className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="size-4 text-emerald" aria-hidden="true" />
            Confidence & coverage
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-mono text-3xl font-semibold tabular-nums">{data.confidence}%</p>
              <p className="text-xs text-muted-foreground">Confidence level</p>
            </div>
            <div>
              <p className="font-mono text-3xl font-semibold tabular-nums">{data.evidenceCoverage}%</p>
              <p className="text-xs text-muted-foreground">Evidence coverage</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Database className="size-4 text-violet" aria-hidden="true" />
            {data.dataPoints.toLocaleString('en-IN')} data points analysed
          </div>
          <ul className="flex flex-col gap-2">
            {data.sourcesAnalysed.map((s) => (
              <li key={s.label} className="flex items-center justify-between text-sm">
                <span className="text-foreground/85">{s.label}</span>
                <span className="font-mono tabular-nums text-muted-foreground">{s.count.toLocaleString('en-IN')}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </section>
  )
}
