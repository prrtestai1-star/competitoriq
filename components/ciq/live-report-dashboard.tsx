'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Activity, AudioWaveform, ChartNoAxesCombined, Clock3, FileText, Gauge, Radar, ShieldCheck, Sparkles, Target, Users } from 'lucide-react'

type LiveReportData = {
  analysis: {
    id: string
    productName: string
    category: string | null
    marketplace: string | null
    targetPrice: number | null
    currency: string
  }
  report: {
    id: string
    agentName: string
    status: string
    outputText: string
    structuredOutput: Record<string, unknown>
    createdAt: string
  }
  analysisStatus: string
}

function splitReport(content: string) {
  const sections: { title: string; body: string[] }[] = []
  let current = { title: 'Executive intelligence report', body: [] as string[] }
  for (const raw of content.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line === '---') continue
    const heading = line.match(/^#{1,3}\s+(.+)$/)
    if (heading) {
      if (current.body.length) sections.push(current)
      current = { title: heading[1].replace(/\*\*/g, ''), body: [] }
    } else {
      current.body.push(line.replace(/^[-*]\s+/, '• ').replace(/\*\*/g, '').replace(/\*/g, ''))
    }
  }
  if (current.body.length) sections.push(current)
  return sections
}

function ReportText({ lines }: { lines: string[] }) {
  return <div className="space-y-3 text-[13px] leading-7 text-slate-300">{lines.map((line, i) => <p key={i} className={line.startsWith('• ') ? 'pl-4 first-letter:text-cyan-300' : ''}>{line}</p>)}</div>
}

export function LiveReportDashboard({ data, onReset }: { data: LiveReportData; onReset: () => void }) {
  const [active, setActive] = useState(0)
  const sections = useMemo(() => splitReport(data.report.outputText || 'The agent has not supplied report text yet.'), [data.report.outputText])
  const isComplete = data.report.status.toLowerCase() === 'completed'
  const date = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' }).format(new Date(data.report.createdAt))
  useEffect(() => {
    document.documentElement.classList.add('ciq-motion-ready')
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(Number(visible.target.getAttribute('data-section-index') || 0))
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, .2, .5] })
    document.querySelectorAll('[data-section-index]').forEach((node) => observer.observe(node))
    return () => { observer.disconnect(); document.documentElement.classList.remove('ciq-motion-ready') }
  }, [sections.length])

  const nav = [
    { label: 'Overview', icon: Radar, id: 'live-overview' },
    ...sections.map((section, i) => ({ label: section.title, icon: i === 0 ? Sparkles : FileText, id: `live-section-${i}` })),
  ]

  return (
    <div className="dashboard-shell min-h-dvh -mx-4 -mt-8 px-4 pb-12 text-slate-100 md:-mx-6 md:-mt-12 md:px-6">
      <div className="scroll-progress no-print" aria-hidden="true"><span style={{ transform: 'scaleX(0)' }} /></div>
      <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-[244px] flex-col border-r border-white/[0.07] bg-[#080c16]/90 px-4 py-5 backdrop-blur-xl lg:flex">
        <div className="flex items-center gap-3 px-2 py-1"><span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500"><Radar className="size-5 text-slate-950" /></span><span><b className="block font-mono text-xs tracking-[0.16em]">COMPETITORIQ</b><small className="text-[10px] text-slate-400">INTELLIGENCE SUITE</small></span></div>
        <p className="mt-10 px-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">Report workspace</p>
        <nav className="mt-3 flex flex-col gap-1">{nav.map(({ label, icon: Icon, id }, i) => <a key={id} href={`#${id}`} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs transition ${active === i ? 'border border-cyan-300/15 bg-cyan-300/[0.08] text-cyan-200' : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'}`}><Icon className="size-4 shrink-0"/><span className="truncate">{label}</span></a>)}</nav>
        <div className="mt-auto rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-cyan-300/[0.08] to-violet-400/[0.07] p-4"><ShieldCheck className="size-5 text-cyan-200"/><p className="mt-3 text-xs font-medium">Live customer report</p><p className="mt-1 text-[10px] leading-relaxed text-slate-400">Metrics appear only when verified agent data is available.</p></div>
      </aside>

      <div className="lg:pl-[244px]">
        <header className="sticky top-0 z-20 border-b border-white/[0.07] bg-[#090d18]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between gap-3 px-2 md:px-5">
            <div className="flex items-center gap-2 text-[11px] text-slate-400"><Radar className="size-4 text-cyan-300 lg:hidden"/><span className="hidden lg:inline">Workspace /</span><span className="text-white">Intelligence report</span></div>
            <div className="flex items-center gap-2"><span className="hidden items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-2.5 py-1 text-[10px] text-emerald-200 sm:flex"><span className="size-1.5 rounded-full bg-emerald-300"/>{isComplete ? 'Agent report completed' : 'Agent report preliminary'}</span><button onClick={onReset} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] hover:bg-white/[0.07]"><ArrowLeft className="size-3.5"/>New analysis</button></div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-1 pb-12 pt-6 md:px-5 md:pt-8">
          <section id="live-overview" data-section-index="0" className="dashboard-reveal mb-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(ellipse_at_top_right,oklch(0.48_0.18_285_/_0.18),transparent_45%),linear-gradient(120deg,oklch(0.19_0.04_265_/_0.94),oklch(0.13_0.035_265_/_0.92))] p-5 md:p-7">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full border border-cyan-300/20 bg-cyan-300/[0.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-cyan-200">Live analysis</span><span className="text-[10px] text-slate-400">{data.analysis.marketplace || 'Marketplace pending'} · {data.analysis.category || 'Category pending'}</span></div><h1 className="mt-3 text-2xl font-semibold tracking-tight md:text-4xl">Market intelligence <span className="text-gradient">dashboard</span></h1><p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-400 md:text-sm">A customer-specific intelligence report for <strong className="text-white">{data.analysis.productName}</strong>.</p></div>
              <div className="rounded-xl border border-white/[0.08] bg-black/20 px-4 py-3"><div className="flex items-center gap-2 text-cyan-200"><Activity className="size-4"/><span className="text-[10px]">Report generated</span></div><p className="mt-1 text-xs font-medium text-white">{date}</p></div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 border-t border-white/[0.08] pt-4 text-[10px] text-slate-400"><span className="inline-flex items-center gap-1.5"><Sparkles className="size-3 text-cyan-200"/>Chief Intelligence Agent</span><span>·</span><span className="inline-flex items-center gap-1.5"><AudioWaveform className="size-3 text-violet-300"/>Specialist research pipeline</span><span>·</span><span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-3 text-emerald-300"/>Evidence-aware reporting</span></div>
          </section>

          <nav className="no-print sticky top-14 z-20 mb-6 -mx-1 overflow-x-auto border-y border-white/[0.07] bg-[#090d18]/90 px-1 py-2 backdrop-blur-xl lg:hidden"><div className="flex min-w-max gap-1">{nav.map(({ label, id }, i) => <a key={id} href={`#${id}`} className={`rounded-lg px-3 py-2 text-[11px] ${active === i ? 'bg-cyan-300/10 text-cyan-200' : 'text-slate-400'}`}>{label}</a>)}</div></nav>

          <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5"><div className="flex items-center justify-between text-slate-400"><span className="text-[10px] uppercase tracking-wider">Target selling price</span><Target className="size-4 text-cyan-200"/></div><p className="mt-3 font-mono text-2xl font-semibold">{data.analysis.currency} {Number(data.analysis.targetPrice || 0).toLocaleString('en-IN')}</p><p className="mt-1 text-[10px] text-slate-500">Customer-provided input</p></div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5"><div className="flex items-center justify-between text-slate-400"><span className="text-[10px] uppercase tracking-wider">Research status</span><Activity className="size-4 text-emerald-200"/></div><p className="mt-3 text-2xl font-semibold capitalize">{data.report.status.replaceAll('_',' ')}</p><p className="mt-1 text-[10px] text-slate-500">Agent-reported status</p></div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5"><div className="flex items-center justify-between text-slate-400"><span className="text-[10px] uppercase tracking-wider">Opportunity score</span><Gauge className="size-4 text-violet-200"/></div><p className="mt-3 text-lg font-semibold">Awaiting verified metric</p><p className="mt-1 text-[10px] text-slate-500">No numeric score supplied by agent</p></div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5"><div className="flex items-center justify-between text-slate-400"><span className="text-[10px] uppercase tracking-wider">Competitor benchmark</span><Users className="size-4 text-amber-200"/></div><p className="mt-3 text-lg font-semibold">Awaiting verified data</p><p className="mt-1 text-[10px] text-slate-500">No structured competitor rows received</p></div>
          </section>

          {!isComplete && <div className="mb-6 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3 text-xs leading-relaxed text-amber-100">This report is marked “{data.report.status.replaceAll('_',' ')}”. Treat its findings as preliminary until missing inputs and specialist evidence are resolved.</div>}

          <div className="mb-4 flex items-center justify-between gap-3"><div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200">Research output</p><h2 className="mt-1 text-xl font-semibold">Intelligence findings</h2></div><span className="text-[10px] text-slate-500">{sections.length} report sections</span></div>
          <div className="grid gap-4">
            {sections.map((section, i) => <section id={`live-section-${i}`} data-section-index={i+1} key={i} className="dashboard-reveal scroll-mt-28 rounded-2xl border border-white/[0.08] bg-[linear-gradient(135deg,rgba(255,255,255,.035),rgba(255,255,255,.015))] p-5 md:p-7"><div className="mb-4 flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.07] text-cyan-200"><ChartNoAxesCombined className="size-4"/></span><div><p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">Section {String(i+1).padStart(2,'0')}</p><h3 className="text-base font-semibold text-white md:text-lg">{section.title}</h3></div></div><ReportText lines={section.body}/></section>)}
          </div>
          <footer className="mt-10 border-t border-white/[0.08] pt-5 text-[10px] leading-relaxed text-slate-500">COMPETITORIQ AI-generated decision support. Numeric gauges, charts and competitor comparisons will be populated when the specialist agents provide verified structured outputs. Analysis ID: {data.analysis.id} · Report ID: {data.report.id}</footer>
        </main>
      </div>
    </div>
  )
}
