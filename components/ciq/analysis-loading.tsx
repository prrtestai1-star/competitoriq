'use client'

import { useEffect, useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { GlassCard } from './primitives'

const STEPS = [
  'Resolving product & category signals',
  'Deploying competitor research agents',
  'Collecting price history & listings',
  'Analysing customer reviews',
  'Modelling price forecast',
  'Synthesising strategic recommendations',
]

export function AnalysisLoading({ productName }: { productName: string }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 650)
    return () => clearInterval(id)
  }, [])

  const progress = Math.round(((step + 1) / STEPS.length) * 100)

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center py-10" role="status" aria-live="polite">
      <div className="relative mb-10 flex size-40 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border border-dashed border-primary/40 [animation-duration:8s]" />
        <div className="absolute inset-4 animate-spin rounded-full border-2 border-transparent border-t-cyan border-r-violet [animation-duration:1.6s]" />
        <div className="absolute inset-10 rounded-full bg-primary/20 blur-xl" />
        <span className="relative font-mono text-3xl font-semibold tabular-nums">{progress}%</span>
      </div>

      <h2 className="text-center text-2xl font-semibold tracking-tight text-balance">
        AI agents are analysing <span className="text-gradient">{productName}</span>
      </h2>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        This usually takes a few moments. Please keep this tab open.
      </p>

      <GlassCard className="mt-8 w-full">
        <ol className="flex flex-col gap-3">
          {STEPS.map((label, i) => {
            const done = i < step
            const active = i === step
            return (
              <li key={label} className="flex items-center gap-3 text-sm">
                <span
                  className={cn(
                    'flex size-6 items-center justify-center rounded-full border',
                    done && 'border-emerald/50 bg-emerald/15 text-emerald',
                    active && 'border-primary/60 bg-primary/15 text-primary',
                    !done && !active && 'border-border text-muted-foreground',
                  )}
                >
                  {done ? (
                    <Check className="size-3.5" aria-hidden="true" />
                  ) : active ? (
                    <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <span className="font-mono text-[10px]">{i + 1}</span>
                  )}
                </span>
                <span className={cn(done || active ? 'text-foreground' : 'text-muted-foreground')}>{label}</span>
              </li>
            )
          })}
        </ol>
        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan via-primary to-violet transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </GlassCard>
    </div>
  )
}
