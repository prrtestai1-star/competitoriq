'use client'

import { AnimatedCounter } from './animated-counter'
import { AnimatedGauge } from './animated-gauge'
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, CircleAlert, Crosshair, ShieldCheck, Sparkles, Target } from 'lucide-react'
import type { AnalysisResult } from '@/lib/types'
import { GlassCard } from '../primitives'

export function OverviewSection({ result }: { result: AnalysisResult }) {
  const { executive, market, recommendations, price } = result
  return (
    <section id="overview" aria-labelledby="overview-title" className="dashboard-reveal scroll-mt-28">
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
            <AnimatedGauge value={executive.opportunityScore} size="large" label="Opportunity Score" explanation="Overall potential to enter and win in this market." />
            <div className="max-w-48">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">AI verdict</p>
              <h3 className="mt-2 text-xl font-semibold text-emerald">{executive.verdict}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{executive.verdictSummary}</p>
            </div>
          </div>
          <div className="relative mt-5 grid w-full grid-cols-3 items-center divide-x divide-border border-t border-border pt-4 text-center">
            <div className="flex justify-center"><AnimatedGauge value={executive.confidence} label="Confidence" explanation="Confidence in the overall analysis and its conclusions." /></div>
            <div className="flex justify-center"><AnimatedGauge value={executive.evidenceCoverage} label="Evidence Coverage" explanation="Coverage of supporting evidence across the analysis." /></div>
            <div><p className="font-mono text-xl font-semibold"><AnimatedCounter value={executive.dataPoints} /></p><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Signals</p></div>
          </div>
        </GlassCard>

        <div className="grid gap-4 sm:grid-cols-2">
          <GlassCard className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Market position</span>
              <BriefcaseBusiness className="size-4 text-cyan" />
            </div>
            <div className="mt-4"><p className="text-2xl font-semibold">Upper-mid value</p><p className="mt-1 text-xs text-muted-foreground">Distinct feature space at accessible price</p></div>
            <div className="mt-3 flex justify-center"><AnimatedGauge value={executive.marketAttractiveness} label="Market Attractiveness" explanation="Demand, growth and margin potential in the target market." /></div>
          </GlassCard>
          <GlassCard className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Competitive intensity</span>
              <Crosshair className="size-4 text-violet" />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Busy segment. Sharp positioning required.</p>
            <div className="mt-2 flex justify-center"><AnimatedGauge value={executive.competitiveIntensity} label="Competitive Intensity" explanation="How crowded the segment is; higher intensity means harder to win share." /></div>
          </GlassCard>
          <GlassCard className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Pricing position</span>
              <Target className="size-4 text-emerald" />
            </div>
            <div className="mt-4"><p className="font-mono text-2xl font-semibold">₹{result.request.targetPrice.toLocaleString('en-IN')}</p><p className="mt-1 text-xs text-muted-foreground">Target · {price.positioning}</p></div>
            <div className="mt-5 flex items-center gap-2 text-xs text-emerald"><ArrowDownRight className="dashboard-trend-icon size-4" />Suggested range ₹{price.suggestedMin.toLocaleString('en-IN')}–₹{price.suggestedMax.toLocaleString('en-IN')}</div>
          </GlassCard>
          <GlassCard className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Product viability</span>
              <ShieldCheck className="size-4 text-emerald" />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Strengths align with emerging customer needs</p>
            <div className="mt-2 flex justify-center"><AnimatedGauge value={executive.productViability} label="Product Viability" explanation="How well the product&apos;s strengths align with customer needs." /></div>
            <div className="mt-2 flex items-center gap-2 text-xs text-cyan"><ArrowUpRight className="dashboard-trend-icon size-4" />Potential to earn a clear niche</div>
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
