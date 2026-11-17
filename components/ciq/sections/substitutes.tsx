import { Shuffle, Plus, Minus, Lightbulb } from 'lucide-react'
import type { AnalysisResult } from '@/lib/types'
import { GlassCard, SectionHeader, inr } from '../primitives'

export function SubstitutesSection({ data, demo }: { data: AnalysisResult['substitutes']; demo: boolean }) {
  return (
    <section aria-labelledby="substitutes">
      <SectionHeader
        id="substitutes"
        index="08"
        icon={Shuffle}
        title="Substitute Product Intelligence"
        description="Alternative products customers consider instead of yours, and how to win them over."
        demo={demo}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {data.map((s) => (
          <GlassCard key={s.name} className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-violet">{s.type}</p>
                <h3 className="mt-1 text-lg font-semibold">{s.name}</h3>
              </div>
              <p className="shrink-0 rounded-lg bg-white/5 px-2.5 py-1 font-mono text-xs tabular-nums">
                {inr(s.priceMin)}–{inr(s.priceMax)}
              </p>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {s.features.map((f) => (
                <li key={f} className="rounded-md bg-white/[0.05] px-2 py-1 text-[11px]">
                  {f}
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="mb-1.5 text-xs font-medium text-emerald">Advantages</p>
                <ul className="flex flex-col gap-1">
                  {s.pros.map((p) => (
                    <li key={p} className="flex items-start gap-1.5">
                      <Plus className="mt-0.5 size-3.5 shrink-0 text-emerald" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-medium text-destructive">Disadvantages</p>
                <ul className="flex flex-col gap-1">
                  {s.cons.map((c) => (
                    <li key={c} className="flex items-start gap-1.5">
                      <Minus className="mt-0.5 size-3.5 shrink-0 text-destructive" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-auto flex gap-2 rounded-xl border border-cyan/25 bg-cyan/[0.06] p-3 text-sm">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
              {s.opportunity}
            </p>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
