'use client'

import { CheckCircle2, MessageSquareQuote, ShieldAlert, Sparkles } from 'lucide-react'
import { AnimatedCounter } from './animated-counter'
import type { AnalysisResult } from '@/lib/types'
import { GlassCard } from '../primitives'

export function VoiceSection({ result }: { result: AnalysisResult }) {
  const voice = result.voice
  const coverage = result.executive.evidenceCoverage
  return (
    <section id="voice" aria-labelledby="voice-title" className="dashboard-reveal scroll-mt-28">
      <div className="mb-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">04 / Customer voice intelligence</p>
        <h2 id="voice-title" className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">Hear what buyers value — and what frustrates them</h2>
        <p className="mt-1 text-sm text-muted-foreground">Recurring themes from customer review analysis, with coverage shown transparently.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassCard>
          <div className="flex items-center justify-between"><h3 className="text-sm font-semibold">Sentiment mix</h3><MessageSquareQuote className="size-4 text-cyan" /></div>
          <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-white/5" role="img" aria-label={`Positive ${voice.sentiment.positive}%, neutral ${voice.sentiment.neutral}%, negative ${voice.sentiment.negative}%`}>
            <span className="dashboard-sentiment-bar bg-emerald" style={{ width: `${voice.sentiment.positive}%` }} /><span className="dashboard-sentiment-bar bg-cyan/70" style={{ width: `${voice.sentiment.neutral}%` }} /><span className="dashboard-sentiment-bar bg-rose-400" style={{ width: `${voice.sentiment.negative}%` }} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div><p className="font-mono text-2xl font-semibold text-emerald">{voice.sentiment.positive}%</p><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Positive</p></div>
            <div><p className="font-mono text-2xl font-semibold text-cyan">{voice.sentiment.neutral}%</p><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Neutral</p></div>
            <div><p className="font-mono text-2xl font-semibold text-rose-300">{voice.sentiment.negative}%</p><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Negative</p></div>
          </div>
          <div className="mt-5 rounded-xl border border-border bg-white/[0.025] p-4"><div className="flex items-center justify-between text-xs"><span className="text-muted-foreground">Reviews analysed</span><span className="font-mono font-semibold"><AnimatedCounter value={voice.reviewsAnalysed} format={(value) => value.toLocaleString('en-IN')} /></span></div><div className="mt-3 flex items-center justify-between text-xs"><span className="text-muted-foreground">Evidence coverage</span><span className="font-mono font-semibold">{coverage}%</span></div><div className="mt-2 h-1.5 rounded-full bg-white/5"><div className="h-full rounded-full bg-gradient-to-r from-cyan to-violet" style={{ width: `${coverage}%` }} /></div><p className="mt-2 text-[10px] text-muted-foreground">Demo review corpus · marketplace coverage may vary</p></div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <ThemeList title="What buyers like" items={voice.positives.slice(0, 3)} tone="emerald" />
            <ThemeList title="Common complaints" items={voice.complaints.slice(0, 3)} tone="rose" />
          </div>
        </GlassCard>
        <div className="grid gap-4 sm:grid-cols-2">
          <GlassCard className="border-rose-300/15">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><ShieldAlert className="size-4 text-rose-300" />Recurring complaints</h3>
            <ul className="flex flex-col gap-3">{voice.painPoints.map((item, i) => <li key={item} className="flex gap-3 text-xs leading-relaxed"><span className="font-mono text-rose-300/70">0{i + 1}</span>{item}</li>)}</ul>
            <div className="mt-5 rounded-lg bg-rose-300/[0.06] p-3 text-[11px] leading-relaxed text-muted-foreground"><strong className="font-medium text-rose-200">Evidence note:</strong> Complaint themes are synthesized from the demo corpus; no live Amazon reviews were queried.</div>
          </GlassCard>
          <GlassCard className="border-cyan/15">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><Sparkles className="size-4 text-cyan" />Customer expectations</h3>
            <ul className="flex flex-col gap-3">{voice.unmetNeeds.map((item) => <li key={item} className="flex gap-2.5 text-xs leading-relaxed"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-cyan" />{item}</li>)}</ul>
            <div className="mt-5 border-t border-border pt-4"><p className="mb-2 text-[10px] uppercase tracking-wider text-muted-foreground">Feature requests</p><p className="text-xs leading-relaxed">Prioritize seamless multipoint switching, longer-wear comfort and a faster, clearer warranty journey.</p></div>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}

function ThemeList({ title, items, tone }: { title: string; items: AnalysisResult['voice']['positives']; tone: 'emerald' | 'rose' }) {
  const color = tone === 'emerald' ? 'text-emerald' : 'text-rose-300'
  return <div><h4 className={`mb-2 text-[10px] font-semibold uppercase tracking-wider ${color}`}>{title}</h4><ul className="flex flex-col gap-2">{items.map((item) => <li key={item.theme} className="flex items-center justify-between gap-2 text-[11px]"><span className="truncate">{item.theme}</span><span className="shrink-0 font-mono text-muted-foreground">{item.share}%</span></li>)}</ul></div>
}
