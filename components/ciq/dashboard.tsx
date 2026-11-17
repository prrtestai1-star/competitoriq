'use client'

import { TriangleAlert } from 'lucide-react'
import type { AnalysisResult } from '@/lib/types'
import { ReportBar } from './report-bar'
import { ExecutiveSection } from './sections/executive'
import { ProductSection } from './sections/product'
import { CompetitorSection } from './sections/competitors'
import { PriceSection } from './sections/price'
import { ForecastSection } from './sections/forecast'
import { MarketSection } from './sections/market'
import { VoiceSection } from './sections/voice'
import { SubstitutesSection } from './sections/substitutes'
import { RecommendationsSection } from './sections/recommendations'

const NAV = [
  ['executive', 'Executive'],
  ['product', 'Product'],
  ['competitors', 'Competitors'],
  ['price', 'Price'],
  ['forecast', 'Forecast'],
  ['market', 'Market'],
  ['voice', 'Customer voice'],
  ['substitutes', 'Substitutes'],
  ['recommendations', 'Strategy'],
] as const

export function Dashboard({ result, onReset }: { result: AnalysisResult; onReset: () => void }) {
  const demo = result.source === 'demo'
  return (
    <div className="flex flex-col gap-6">
      {demo && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-xl border border-amber/40 bg-amber/[0.08] px-4 py-3 text-sm text-amber"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            <strong className="font-semibold">DEMO DATA.</strong> This preview uses illustrative sample data, not real
            market research. Connect the n8n API Gateway to generate live analysis for your product.
          </p>
        </div>
      )}

      <ReportBar result={result} onReset={onReset} />

      <nav
        aria-label="Dashboard sections"
        className="no-print sticky top-[65px] z-20 -mx-4 overflow-x-auto border-y border-border bg-background/80 px-4 py-2 backdrop-blur-xl md:mx-0 md:rounded-xl md:border"
      >
        <ul className="flex gap-1">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="block whitespace-nowrap rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-14 [&_section]:scroll-mt-36">
        <ExecutiveSection data={result.executive} demo={demo} />
        <ProductSection data={result.product} demo={demo} />
        <CompetitorSection
          competitors={result.competitors}
          targetPrice={result.request.targetPrice}
          productName={result.request.productName}
          demo={demo}
        />
        <PriceSection price={result.price} competitors={result.competitors} targetPrice={result.request.targetPrice} demo={demo} />
        <ForecastSection data={result.forecast} demo={demo} />
        <MarketSection data={result.market} demo={demo} />
        <VoiceSection data={result.voice} demo={demo} />
        <SubstitutesSection data={result.substitutes} demo={demo} />
        <RecommendationsSection data={result.recommendations} demo={demo} />
      </div>

      <p className="border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
        COMPETITORIQ insights are AI-generated decision support. Forecasts are estimates with uncertainty and are not
        guaranteed future prices. Always validate critical decisions with your own research.
      </p>
    </div>
  )
}
