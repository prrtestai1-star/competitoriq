'use client'

import { useState } from 'react'
import { Radar, ShieldCheck, LineChart, Users, BrainCircuit } from 'lucide-react'
import type { AnalysisRequest, AnalysisResult } from '@/lib/types'
import { buildDemoAnalysis, DEMO_REQUEST } from '@/lib/demo-data'
import { AnalysisForm } from './analysis-form'
import { AnalysisLoading } from './analysis-loading'
import { Dashboard } from './dashboard'

type Stage = { name: 'form'; error?: string } | { name: 'loading'; productName: string } | { name: 'result'; result: AnalysisResult }

const MIN_LOADING_MS = 4000

const HIGHLIGHTS = [
  { icon: Users, label: 'Competitor benchmarking' },
  { icon: LineChart, label: 'Price history & forecast' },
  { icon: BrainCircuit, label: 'AI launch strategy' },
  { icon: ShieldCheck, label: 'Server-side secure pipeline' },
]

export function CompetitorIQApp() {
  const [stage, setStage] = useState<Stage>({ name: 'form' })

  async function runAnalysis(request: AnalysisRequest) {
    setStage({ name: 'loading', productName: request.productName })
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const started = Date.now()
    try {
      const res = await fetch('/api/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      })
      const body = await res.json()
      const wait = MIN_LOADING_MS - (Date.now() - started)
      if (wait > 0) await new Promise((r) => setTimeout(r, wait))
      if (!res.ok) return setStage({ name: 'form', error: body.error ?? 'Analysis failed. Please try again.' })
      setStage({ name: 'result', result: body as AnalysisResult })
    } catch {
      setStage({ name: 'form', error: 'Network error. Please check your connection and try again.' })
    }
  }

  return (
    <div className="min-h-dvh">
      <header className="no-print sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <button
            type="button"
            onClick={() => setStage({ name: 'form' })}
            className="flex items-center gap-2.5"
            aria-label="COMPETITORIQ home"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan via-primary to-violet shadow-[0_0_20px_-4px_var(--primary)]">
              <Radar className="size-5 text-primary-foreground" aria-hidden="true" />
            </span>
            <span className="text-left leading-tight">
              <span className="block font-mono text-sm font-bold tracking-[0.2em]">COMPETITORIQ</span>
              <span className="block text-[11px] text-muted-foreground">AI Agent Competitor Intelligence</span>
            </span>
          </button>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground sm:inline-flex">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald" aria-hidden="true" />
              Agents online
            </span>
            {stage.name === 'form' && (
              <button
                type="button"
                onClick={() => setStage({ name: 'result', result: buildDemoAnalysis(DEMO_REQUEST) })}
                className="rounded-lg border border-input bg-white/[0.04] px-3 py-1.5 text-xs font-medium transition hover:bg-white/10"
              >
                View demo dashboard
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        {stage.name === 'form' && (
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                Built for Amazon India sellers
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-5xl lg:text-6xl">
                Know your market <span className="text-gradient">before you launch.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
                Autonomous AI agents research your competitors, track price movements, decode customer reviews and
                deliver a board-ready strategy for your next product.
              </p>
              <ul className="mt-8 grid max-w-lg grid-cols-2 gap-3">
                {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                  <li key={label} className="glass flex items-center gap-3 rounded-xl px-4 py-3 text-sm">
                    <Icon className="size-4 shrink-0 text-cyan" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
            <AnalysisForm onSubmit={runAnalysis} error={stage.error} />
          </div>
        )}
        {stage.name === 'loading' && <AnalysisLoading productName={stage.productName} />}
        {stage.name === 'result' && <Dashboard result={stage.result} onReset={() => setStage({ name: 'form' })} />}
      </main>
    </div>
  )
}
