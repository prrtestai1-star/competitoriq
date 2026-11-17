import { Boxes, CheckCircle2, Lightbulb, ListChecks, TriangleAlert } from 'lucide-react'
import type { AnalysisResult } from '@/lib/types'
import { BulletList, CardTitle, GlassCard, SectionHeader } from '../primitives'

export function ProductSection({ data, demo }: { data: AnalysisResult['product']; demo: boolean }) {
  return (
    <section aria-labelledby="product">
      <SectionHeader
        id="product"
        index="02"
        icon={Boxes}
        title="Product Intelligence"
        description="Your product profile, feature set and where it can stand apart."
        demo={demo}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard>
          <CardTitle icon={Boxes}>Product details</CardTitle>
          <dl className="flex flex-col divide-y divide-border">
            {data.details.map((d) => (
              <div key={d.label} className="flex items-start justify-between gap-4 py-2.5 text-sm first:pt-0">
                <dt className="shrink-0 text-muted-foreground">{d.label}</dt>
                <dd className="text-right font-medium">{d.value}</dd>
              </div>
            ))}
          </dl>
        </GlassCard>

        <GlassCard>
          <CardTitle icon={ListChecks}>Product features</CardTitle>
          <ul className="flex flex-wrap gap-2">
            {data.features.map((f) => (
              <li key={f} className="rounded-lg border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-medium text-foreground">
                {f}
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="flex flex-col gap-5">
          <div>
            <CardTitle icon={CheckCircle2}>Strengths</CardTitle>
            <BulletList items={data.strengths} tone="emerald" />
          </div>
          <div>
            <CardTitle icon={TriangleAlert}>Weaknesses</CardTitle>
            <BulletList items={data.weaknesses} tone="destructive" />
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-3">
          <CardTitle icon={Lightbulb}>Differentiation opportunities</CardTitle>
          <div className="grid gap-4 md:grid-cols-3">
            {data.differentiation.map((d, i) => (
              <div key={d.title} className="rounded-xl border border-violet/25 bg-violet/[0.07] p-4">
                <p className="font-mono text-xs text-violet">0{i + 1}</p>
                <p className="mt-1 font-semibold">{d.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d.detail}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
