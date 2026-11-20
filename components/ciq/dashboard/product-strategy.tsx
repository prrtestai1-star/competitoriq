import { ArrowUpRight, Check, CircleAlert, Compass, Lightbulb, Shield, Sparkles } from 'lucide-react'
import type { AnalysisResult } from '@/lib/types'
import { BulletList, GlassCard } from '../primitives'

export function ProductStrategy({ result }: { result: AnalysisResult }) {
  const { product, recommendations, market } = result
  return <>
    <section id="product" aria-labelledby="product-title" className="dashboard-reveal scroll-mt-28">
      <div className="mb-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">05 / Product intelligence</p>
        <h2 id="product-title" className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">Turn product signals into differentiation</h2>
        <p className="mt-1 text-sm text-muted-foreground">Translate category strengths and gaps into specific improvements customers can feel.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard><h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><span className="grid size-7 place-items-center rounded-lg bg-emerald/10 text-emerald"><Check className="size-4" /></span>Product strengths</h3><BulletList items={product.strengths} tone="emerald" /></GlassCard>
        <GlassCard><h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><span className="grid size-7 place-items-center rounded-lg bg-amber/10 text-amber"><CircleAlert className="size-4" /></span>Product weaknesses</h3><BulletList items={product.weaknesses} tone="amber" /></GlassCard>
        <GlassCard><h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><span className="grid size-7 place-items-center rounded-lg bg-violet/10 text-violet"><Lightbulb className="size-4" /></span>Feature gaps to close</h3><BulletList items={recommendations.improvements} tone="violet" /></GlassCard>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">{product.differentiation.map((item, i) => <GlassCard key={item.title} className="relative overflow-hidden"><p className="font-mono text-[10px] uppercase tracking-wider text-cyan">Opportunity 0{i + 1}</p><h3 className="mt-2 text-sm font-semibold">{item.title}</h3><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.detail}</p><ArrowUpRight className="absolute right-5 top-5 size-4 text-cyan/60" /></GlassCard>)}</div>
    </section>

    <section id="strategy" aria-labelledby="strategy-title" className="dashboard-reveal scroll-mt-28">
      <div className="mb-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">06 / Competitive strategy</p>
        <h2 id="strategy-title" className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">A practical path to market</h2>
        <p className="mt-1 text-sm text-muted-foreground">Clear positioning, pricing direction and the next actions to validate.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1fr_1fr_0.9fr]">
        <GlassCard className="border-cyan/20"><h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><Compass className="size-4 text-cyan" />Recommended positioning</h3><p className="text-sm leading-relaxed">{recommendations.enterRationale}</p><div className="mt-4 rounded-xl border border-cyan/15 bg-cyan/[0.04] p-4"><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Positioning territory</p><p className="mt-1 text-sm font-medium">Premium call clarity · dependable everyday fit</p></div><p className="mt-4 text-xs leading-relaxed text-muted-foreground">{recommendations.priceRationale}</p></GlassCard>
        <GlassCard className="border-violet/20"><h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><Sparkles className="size-4 text-violet" />Market entry playbook</h3><ol className="flex flex-col gap-4">{recommendations.opportunities.slice(0, 3).map((item, i) => <li key={item} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full border border-violet/30 font-mono text-[10px] text-violet">{i + 1}</span><span className="text-xs leading-relaxed">{item}</span></li>)}</ol><div className="mt-5 rounded-xl bg-white/[0.03] p-3 text-xs"><span className="text-muted-foreground">Suggested launch price</span><span className="ml-2 font-mono font-semibold text-cyan">₹{recommendations.recommendedPrice.toLocaleString('en-IN')}</span></div></GlassCard>
        <GlassCard className="border-amber/15"><h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><Shield className="size-4 text-amber" />Priorities & risks</h3><p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-emerald">Priority actions</p><ul className="mb-5 flex flex-col gap-2">{recommendations.differentiation.map((item) => <li key={item} className="flex gap-2 text-xs leading-relaxed"><Check className="mt-0.5 size-3 shrink-0 text-emerald" />{item}</li>)}</ul><p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-amber">Watch closely</p><ul className="flex flex-col gap-2">{recommendations.risks.slice(0, 2).map((item) => <li key={item} className="flex gap-2 text-xs leading-relaxed"><CircleAlert className="mt-0.5 size-3 shrink-0 text-amber" />{item}</li>)}</ul></GlassCard>
      </div>
      <GlassCard className="mt-4 border-emerald/15"><div className="flex flex-wrap items-start gap-4"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald"><Sparkles className="size-5" /></span><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">Strategic recommendation</h3><p className="mt-2 text-sm leading-relaxed text-foreground/85">{recommendations.finalRecommendation}</p></div></div></GlassCard>
      <div className="mt-4 grid gap-4 md:grid-cols-2">{market.trends.slice(0, 2).map((trend) => <div key={trend.title} className="rounded-xl border border-border bg-white/[0.02] p-4"><p className="text-xs font-medium">{trend.title}</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{trend.detail}</p></div>)}</div>
    </section>
  </>
}
