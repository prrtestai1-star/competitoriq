'use client'

import { useState } from 'react'
import { Radar, ShieldCheck, LineChart, Users, BrainCircuit, LoaderCircle } from 'lucide-react'
import type { AnalysisRequest } from '@/lib/types'
import { AnalysisForm } from './analysis-form'
import { LiveReportDashboard } from './live-report-dashboard'

type ReportData = {
  ready: boolean
  status: string
  analysisStatus: string
  analysis: {
    id: string
    productName: string
    category: string | null
    marketplace: string | null
    targetPrice: number | null
    currency: string
  }
  report?: {
    id: string
    agentName: string
    status: string
    outputText: string
    structuredOutput: Record<string, unknown>
    createdAt: string
  }
}

type Stage =
  | { name: 'form'; error?: string }
  | { name: 'loading'; productName: string }
  | { name: 'accepted'; analysisId: string; productName: string; message: string; checking: boolean }
  | { name: 'result'; data: ReportData & { report: NonNullable<ReportData['report']> } }

const HIGHLIGHTS = [
  { icon: Users, label: 'Competitor benchmarking' },
  { icon: LineChart, label: 'Price history & forecast' },
  { icon: BrainCircuit, label: 'AI launch strategy' },
  { icon: ShieldCheck, label: 'Server-side secure pipeline' },
]

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export function CompetitorIQApp() {
  const [stage, setStage] = useState<Stage>({ name: 'form' })

  async function checkReport(analysisId: string) {
    setStage((current) => current.name === 'accepted' ? { ...current, checking: true } : current)

    // n8n agent runs can legitimately take 10+ minutes. Keep polling until
    // the persisted report is available; never abandon a valid analysis due
    // to a frontend timer. Back off gently to avoid unnecessary requests.
    let attempt = 0
    while (true) {
      try {
        const response = await fetch(`/api/analysis/${encodeURIComponent(analysisId)}`, {
          cache: 'no-store',
          signal: AbortSignal.timeout(15000),
        })
        const body = await response.json() as ReportData & { error?: string }

        if (response.ok && body.ready && body.report?.outputText) {
          setStage({ name: 'result', data: body as ReportData & { report: NonNullable<ReportData['report']> } })
          window.scrollTo({ top: 0, behavior: 'smooth' })
          return
        }

        // Invalid IDs and deleted records are terminal; temporary service
        // errors and reports not yet written are retried.
        if (response.status === 400 || response.status === 404) {
          setStage({
            name: 'accepted',
            analysisId,
            productName: 'your product',
            message: body.error || 'This analysis record could not be found.',
            checking: false,
          })
          return
        }
      } catch {
        // Network interruptions/timeouts are transient while n8n is running.
      }

      attempt += 1
      const delay = Math.min(10000, 2500 + Math.floor(attempt / 4) * 1000)
      await pause(delay)
    }
  }

  async function runAnalysis(request: AnalysisRequest) {
    setStage({ name: 'loading', productName: request.productName })
    window.scrollTo({ top: 0, behavior: 'smooth' })
    try {
      const response = await fetch('/api/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      })
      const body = await response.json()
      if (!response.ok) {
        setStage({ name: 'form', error: body.error ?? 'Analysis failed. Please try again.' })
        return
      }
      if (body.success && body.analysis_id) {
        setStage({
          name: 'accepted',
          analysisId: body.analysis_id,
          productName: request.productName,
          message: body.message ?? 'Your analysis request has been accepted.',
          checking: true,
        })
        await checkReport(body.analysis_id)
        return
      }
      setStage({ name: 'form', error: body.error ?? 'Unexpected response from analysis service.' })
    } catch {
      setStage({ name: 'form', error: 'Network error. Please check your connection and try again.' })
    }
  }

  return (
    <div className="min-h-dvh">
      <header className="no-print sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <button type="button" onClick={() => setStage({ name: 'form' })} className="flex items-center gap-2.5" aria-label="COMPETITORIQ home">
            <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan via-primary to-violet shadow-[0_0_20px_-4px_var(--primary)]">
              <Radar className="size-5 text-primary-foreground" aria-hidden="true" />
            </span>
            <span className="text-left leading-tight">
              <span className="block font-mono text-sm font-bold tracking-[0.2em]">COMPETITORIQ</span>
              <span className="block text-[11px] text-muted-foreground">AI Agent Competitor Intelligence</span>
            </span>
          </button>
          <span className="hidden items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground sm:inline-flex">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald" aria-hidden="true" /> Agents online
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        {stage.name === 'form' && (
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">Built for Amazon sellers</p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-5xl lg:text-6xl">Know your market <span className="text-gradient">before you launch.</span></h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">Autonomous AI agents research your competitors, track price movements, decode customer reviews and deliver a board-ready strategy for your next product.</p>
              <ul className="mt-8 grid max-w-lg grid-cols-2 gap-3">
                {HIGHLIGHTS.map(({ icon: Icon, label }) => <li key={label} className="glass flex items-center gap-3 rounded-xl px-4 py-3 text-sm"><Icon className="size-4 shrink-0 text-cyan" aria-hidden="true" />{label}</li>)}
              </ul>
            </div>
            <AnalysisForm onSubmit={runAnalysis} error={stage.error} />
          </div>
        )}
        {stage.name === 'loading' && (
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-border bg-card/60 p-10 text-center">
            <LoaderCircle className="size-10 animate-spin text-cyan" />
            <h2 className="mt-5 text-2xl font-semibold">Launching intelligence agents</h2>
            <p className="mt-2 text-sm text-muted-foreground">Submitting {stage.productName} to your research workflow…</p>
          </div>
        )}
        {stage.name === 'accepted' && (
          <div className="mx-auto max-w-2xl rounded-2xl border border-cyan/20 bg-card/60 p-8 text-center">
            <LoaderCircle className={`mx-auto size-9 text-cyan ${stage.checking ? 'animate-spin' : ''}`} />
            <h2 className="mt-4 text-2xl font-semibold">Analysis request accepted</h2>
            <p className="mt-3 text-muted-foreground">{stage.message}</p>
            <p className="mt-4 text-sm text-muted-foreground">Product: {stage.productName}</p>
            <p className="mt-2 break-all text-xs text-muted-foreground">Analysis ID: {stage.analysisId}</p>
            <p className="mt-5 text-sm">{stage.checking ? 'Waiting for the workflow to save its report. Successful saved agent outputs will be shown as soon as they are available…' : 'Your report has not appeared yet. You can check again.'}</p>
            <button type="button" disabled={stage.checking} onClick={() => void checkReport(stage.analysisId)} className="mt-6 rounded-lg bg-cyan px-5 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-50">
              {stage.checking ? 'Checking report…' : 'Check report again'}
            </button>
            <button type="button" onClick={() => setStage({ name: 'form' })} className="ml-3 mt-6 rounded-lg border border-input px-5 py-2.5 text-sm">Back to home</button>
          </div>
        )}
        {stage.name === 'result' && <LiveReportDashboard data={stage.data} onReset={() => setStage({ name: 'form' })} />}
      </main>
    </div>
  )
}
