'use client'

import { FileDown, Sheet, Send, Mail, RotateCcw } from 'lucide-react'
import type { AnalysisResult, DeliveryStatus } from '@/lib/types'
import { exportComparisonCsv } from '@/lib/export'
import { cn } from '@/lib/utils'
import { DemoBadge, GlassCard } from './primitives'

const STATUS: Record<DeliveryStatus, { label: string; className: string }> = {
  delivered: { label: 'Delivered', className: 'border-emerald/40 bg-emerald/10 text-emerald' },
  pending: { label: 'Pending', className: 'border-amber/40 bg-amber/10 text-amber' },
  failed: { label: 'Failed', className: 'border-destructive/40 bg-destructive/10 text-destructive' },
  not_configured: { label: 'Not connected', className: 'border-border bg-white/5 text-muted-foreground' },
}

function StatusPill({ icon: Icon, channel, status }: { icon: typeof Send; channel: string; status: DeliveryStatus }) {
  const s = STATUS[status]
  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
      <span className="text-muted-foreground">{channel}</span>
      <span className={cn('rounded-full border px-2 py-0.5 text-xs font-medium', s.className)}>
        {status === 'pending' && <span className="mr-1 inline-block size-1.5 animate-pulse rounded-full bg-amber align-middle" aria-hidden="true" />}
        {s.label}
      </span>
    </div>
  )
}

export function ReportBar({ result, onReset }: { result: AnalysisResult; onReset: () => void }) {
  const demo = result.source === 'demo'
  return (
    <GlassCard className="flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">{result.request.productName}</h1>
          {demo && <DemoBadge />}
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          Report {result.id} · {result.request.marketplace} · {new Date(result.generatedAt).toLocaleString('en-IN')}
        </p>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          <StatusPill icon={Send} channel="Telegram" status={result.delivery.telegram.status} />
          <StatusPill icon={Mail} channel={`Email · ${result.delivery.email.destination ?? ''}`} status={result.delivery.email.status} />
        </div>
      </div>
      <div className="no-print flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-violet px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-10px_var(--primary)] transition hover:brightness-110"
        >
          <FileDown className="size-4" aria-hidden="true" />
          Download PDF report
        </button>
        <button
          type="button"
          onClick={() => exportComparisonCsv(result)}
          className="inline-flex items-center gap-2 rounded-xl border border-input bg-white/[0.04] px-4 py-2.5 text-sm font-medium transition hover:border-cyan/50 hover:bg-cyan/10"
        >
          <Sheet className="size-4" aria-hidden="true" />
          Export comparison
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl border border-input bg-white/[0.04] px-4 py-2.5 text-sm font-medium transition hover:bg-white/10"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          New analysis
        </button>
      </div>
    </GlassCard>
  )
}
