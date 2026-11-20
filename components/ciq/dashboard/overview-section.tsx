'use client'

import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, CircleAlert, Crosshair, ShieldCheck, Sparkles, Target } from 'lucide-react'
import type { AnalysisResult } from '@/lib/types'
import { GlassCard, MetricBar, ScoreRing } from '../primitives'

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    let frame = 0
    const duration = 900
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return <>{display}{suffix}</>
}

export function OverviewSection({ result }: { result: AnalysisResult }) {
  const { executive, market, recommendations, price } = result
  return (
    <section id="overview" aria-labelledby="overview-title" className="scroll-mt-28">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">01 / Executive overview</p>
          <h2 id="overview-title" className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">The opportunity, at a glance</h2>
          <p className="mt-1 text-sm text-muted-foreground">A focused read on market position, pricing, and where to win.</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1.5 text-xs font-medium text-emerald">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald" />
          Opportunity identified
        </span>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_1.9fr]">
        <GlassCard className="relative flex min-h-64 flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.55_0.2_260_/_0.12),transparent_65%)]" />
          <div className="relative flex items-center gap-6">
            <ScoreRing value={executive.opportunityScore} size={144} label="Opportunity" />
            <div className="max-w-48">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">AI verdict</p>
              <h3 className="mt-2 text-xl font-semibold text-emerald">{executive.verdict}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{executive.verdictSummary}</p>
            </div>
          </div>
          <div className="relative mt-5 grid w-full grid-cols-3 divide-x divide-border border-t border-border pt-4 text-center">
            <div><p className="font-mono text-xl font-semibold"><Counter value={executive.confidence} suffix="%" /></p><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Confidence</p></div>
            <div><p className="font-mono text-xl font-semibold"><Counter value={executive.evidenceCoverage} suffix="%" /></p><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Coverage</p></div>
            <div><p className="font-mono text-xl font-semibold"><Counter value={executive.dataPoints} /></p><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Signals</p></div>
          </div>
        </GlassCard>

        <div className="grid gap-4 sm:grid-cols-2">
          <GlassCard className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Market position</span>
              <BriefcaseBusiness className="size-4 text-cyan" />
            </div>
            <div className="mt-4"><p className="text-2xl font-semibold">Upper-mid value</p><p className="mt-1 text-xs text-muted-foreground">Distinct feature space at accessible price</p></div>
            <div className="mt-5"><MetricBar label="Market attractiveness" value={executive.marketAttractiveness} color="var(--cyan)" /></div>
          </GlassCard>
          <GlassCard className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Competitive intensity</span>
              <Crosshair className="size-4 text-violet" />
            </div>
            <div className="mt-4"><p className="text-2xl font-semibold">{executive.competitiveIntensity}<span className="text-sm text-muted-foreground"> / 100</span></p><p className="mt-1 text-xs text-muted-foreground">Busy segment. Sharp positioning required.</p></div>
            <div className="mt-5"><MetricBar label="Intensity" value={executive.competitiveIntensity} color="var(--violet)" /></div>
          </GlassCard>
          <GlassCard className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Pricing position</span>
              <Target className="size-4 text-emerald" />
            </div>
            <div className="mt-4"><p className="font-mono text-2xl font-semibold">₹{result.request.targetPrice.toLocaleString('en-IN')}</p><p className="mt-1 text-xs text-muted-foreground">Target · {price.positioning}</p></div>
            <div className="mt-5 flex items-center gap-2 text-xs text-emerald"><ArrowDownRight className="size-4" />Suggested range ₹{price.suggestedMin.toLocaleString('en-IN')}–₹{price.suggestedMax.toLocaleString('en-IN')}</div>
          </GlassCard>
          <GlassCard className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Product viability</span>
              <ShieldCheck className="size-4 text-emerald" />
            </div>
            <div className="mt-4"><p className="text-2xl font-semibold"><Counter value={executive.productViability} /><span className="text-sm text-muted-foreground"> / 100</span></p><p className="mt-1 text-xs text-muted-foreground">Strengths align with emerging customer needs</p></div>
            <div className="mt-5 flex items-center gap-2 text-xs text-cyan"><ArrowUpRight className="size-4" />Potential to earn a clear niche</div>
          </GlassCard>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center gap-2"><Sparkles className="size-4 text-cyan" /><h3 className="text-sm font-semibold">AI executive recommendation</h3></div>
          <p className="text-sm leading-relaxed text-foreground/90">{recommendations.finalRecommendation}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {recommendations.evidence.slice(0, 3).map((e) => <span key={e.claim} className="rounded-lg border border-border bg-white/[0.03] px-3 py-2 text-xs text-muted-foreground">{e.claim}</span>)}
          </div>
        </GlassCard>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <GlassCard className="border-emerald/20">
            <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald"><Sparkles className="size-3.5" />Key opportunity</h3>
            <p className="text-sm leading-relaxed">{market.opportunities[0]}</p>
          </GlassCard>
          <GlassCard className="border-amber/20">
            <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber"><CircleAlert className="size-3.5" />Key risk</h3>
            <p className="text-sm leading-relaxed">{market.threats[0]}</p>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
