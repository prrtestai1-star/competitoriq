import { BrainCircuit, CircleCheckBig, CircleX, Wrench, Layers, ShieldAlert, Target, FileSearch } from 'lucide-react'
import type { AnalysisResult } from '@/lib/types'
import { BulletList, CardTitle, GlassCard, SectionHeader, inr } from '../primitives'

export function RecommendationsSection({ data, demo }: { data: AnalysisResult['recommendations']; demo: boolean }) {
  return (
    <section aria-labelledby="recommendations">
      <SectionHeader
        id="recommendations"
        index="09"
        icon={BrainCircuit}
        title="AI Strategic Recommendations"
        description="Actionable go-to-market strategy synthesised from all intelligence modules."
        demo={demo}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard className={data.enter ? 'border-emerald/30' : 'border-destructive/30'}>
          <CardTitle>Should you enter?</CardTitle>
          <div className="flex items-center gap-3">
            {data.enter ? (
              <CircleCheckBig className="size-9 text-emerald" aria-hidden="true" />
            ) : (
              <CircleX className="size-9 text-destructive" aria-hidden="true" />
            )}
            <p className="text-2xl font-semibold">{data.enter ? 'Yes, enter' : 'Not recommended'}</p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{data.enterRationale}</p>
        </GlassCard>

        <GlassCard className="border-primary/30">
          <CardTitle>Recommended selling price</CardTitle>
          <p className="font-mono text-4xl font-semibold tabular-nums text-gradient">{inr(data.recommendedPrice)}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{data.priceRationale}</p>
        </GlassCard>

        <GlassCard>
          <CardTitle icon={Wrench}>Suggested improvements</CardTitle>
          <BulletList items={data.improvements} tone="cyan" />
        </GlassCard>

        <GlassCard>
          <CardTitle icon={Layers}>Differentiation strategy</CardTitle>
          <BulletList items={data.differentiation} tone="violet" />
        </GlassCard>
        <GlassCard>
          <CardTitle icon={ShieldAlert}>Risks</CardTitle>
          <BulletList items={data.risks} tone="destructive" />
        </GlassCard>
        <GlassCard>
          <CardTitle icon={Target}>Opportunities</CardTitle>
          <BulletList items={data.opportunities} tone="emerald" />
        </GlassCard>

        <GlassCard className="relative overflow-hidden lg:col-span-3">
          <div className="pointer-events-none absolute -left-20 -top-20 size-60 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <CardTitle icon={BrainCircuit}>Final recommendation</CardTitle>
              <p className="text-lg leading-relaxed text-pretty">{data.finalRecommendation}</p>
            </div>
            <div className="lg:col-span-2">
              <CardTitle icon={FileSearch}>Supporting evidence</CardTitle>
              <ul className="flex flex-col gap-2.5">
                {data.evidence.map((e) => (
                  <li key={e.claim} className="rounded-lg border border-border bg-white/[0.03] px-3 py-2">
                    <p className="text-sm">{e.claim}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{e.source}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
