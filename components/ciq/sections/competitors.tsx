import { Star, Swords, Check, Minus } from 'lucide-react'
import type { AnalysisResult } from '@/lib/types'
import { GlassCard, SectionHeader, inr } from '../primitives'

const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)']

export function CompetitorSection({
  competitors,
  targetPrice,
  productName,
  demo,
  action,
}: {
  competitors: AnalysisResult['competitors']
  targetPrice: number
  productName: string
  demo: boolean
  action?: React.ReactNode
}) {
  return (
    <section aria-labelledby="competitors">
      <SectionHeader
        id="competitors"
        index="03"
        icon={Swords}
        title="Competitor Intelligence"
        description="Leading listings in your segment, benchmarked on price, ratings and features."
        demo={demo}
        action={action}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {competitors.map((c, i) => {
          const discount = Math.round(((c.mrp - c.price) / c.mrp) * 100)
          return (
            <GlassCard key={c.asin} className="relative flex flex-col gap-4 overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-0.5" style={{ background: COLORS[i % 4] }} aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] text-muted-foreground">{c.asin}</p>
                <h3 className="mt-1 font-semibold leading-snug">{c.name}</h3>
                <p className="text-xs text-muted-foreground">{c.brand}</p>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-semibold tabular-nums">{inr(c.price)}</span>
                <span className="text-xs text-muted-foreground line-through">{inr(c.mrp)}</span>
                <span className="text-xs font-medium text-emerald">-{discount}%</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1">
                  <Star className="size-4 fill-amber text-amber" aria-hidden="true" />
                  <span className="font-semibold">{c.rating.toFixed(1)}</span>
                </span>
                <span className="text-muted-foreground">{c.reviews.toLocaleString('en-IN')} reviews</span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {c.features.map((f) => (
                  <li key={f} className="rounded-md bg-white/[0.05] px-2 py-1 text-[11px] text-foreground/85">
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                <span>BSR #{c.bsr} in category</span>
                <span>{c.fulfilment}</span>
              </div>
            </GlassCard>
          )
        })}
      </div>

      <GlassCard className="mt-4 overflow-hidden p-0 md:p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <caption className="sr-only">Side-by-side competitor comparison</caption>
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th scope="col" className="px-5 py-4 font-medium">Product</th>
                <th scope="col" className="px-4 py-4 text-right font-medium">Price</th>
                <th scope="col" className="px-4 py-4 text-right font-medium">vs. target</th>
                <th scope="col" className="px-4 py-4 text-right font-medium">Rating</th>
                <th scope="col" className="px-4 py-4 text-right font-medium">Reviews</th>
                <th scope="col" className="px-4 py-4 text-right font-medium">Battery</th>
                <th scope="col" className="px-4 py-4 text-center font-medium">ANC</th>
                <th scope="col" className="px-5 py-4 text-right font-medium">Warranty</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border bg-primary/[0.08]">
                <th scope="row" className="px-5 py-3.5 text-left font-semibold">
                  {productName} <span className="ml-1 rounded bg-primary/20 px-1.5 py-0.5 text-[10px] text-primary">YOU</span>
                </th>
                <td className="px-4 py-3.5 text-right font-mono tabular-nums">{inr(targetPrice)}</td>
                <td className="px-4 py-3.5 text-right font-mono text-muted-foreground">—</td>
                <td className="px-4 py-3.5 text-right text-muted-foreground">New</td>
                <td className="px-4 py-3.5 text-right text-muted-foreground">0</td>
                <td className="px-4 py-3.5 text-right font-mono">40h</td>
                <td className="px-4 py-3.5 text-center"><Check className="mx-auto size-4 text-emerald" aria-label="Yes" /></td>
                <td className="px-5 py-3.5 text-right font-mono">18 mo</td>
              </tr>
              {competitors.map((c) => {
                const gap = c.price - targetPrice
                return (
                  <tr key={c.asin} className="border-b border-border last:border-0 hover:bg-white/[0.02]">
                    <th scope="row" className="px-5 py-3.5 text-left font-medium">{c.name}</th>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums">{inr(c.price)}</td>
                    <td className={`px-4 py-3.5 text-right font-mono tabular-nums ${gap < 0 ? 'text-destructive' : 'text-emerald'}`}>
                      {gap > 0 ? '+' : ''}
                      {inr(gap)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono">{c.rating.toFixed(1)}</td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums">{c.reviews.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3.5 text-right font-mono">{c.batteryHours}h</td>
                    <td className="px-4 py-3.5 text-center">
                      {c.hasAnc ? (
                        <Check className="mx-auto size-4 text-emerald" aria-label="Yes" />
                      ) : (
                        <Minus className="mx-auto size-4 text-muted-foreground" aria-label="No" />
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono">{c.warrantyMonths} mo</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </section>
  )
}
