'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Activity, ArrowDownToLine, ArrowLeft, ChartNoAxesCombined, CircleHelp, Command, Download, FileText, LayoutDashboard, MessageSquareText, Radar, ShieldCheck, Sparkles, Target, Waypoints } from 'lucide-react'
import type { AnalysisResult } from '@/lib/types'
import { DemoBadge } from './primitives'
import { OverviewSection } from './dashboard/overview-section'
import { MarketSection } from './dashboard/market-section'
import { PricingSection } from './dashboard/pricing-section'
import { VoiceSection } from './dashboard/voice-section'
import { ProductStrategy } from './dashboard/product-strategy'
import { FloatingTools } from './dashboard/floating-tools'

const NAV = [
  { id: 'overview', label: 'Executive overview', icon: LayoutDashboard },
  { id: 'market', label: 'Market intelligence', icon: Waypoints },
  { id: 'pricing', label: 'Pricing intelligence', icon: ChartNoAxesCombined },
  { id: 'voice', label: 'Customer voice', icon: MessageSquareText },
  { id: 'product', label: 'Product intelligence', icon: Target },
  { id: 'strategy', label: 'Competitive strategy', icon: Sparkles },
]

function downloadCsv(result: AnalysisResult) {
  const headers = ['Competitor', 'Brand', 'ASIN', 'Price (INR)', 'Rating', 'Reviews', 'BSR', 'Fulfilment']
  const rows = result.competitors.map((c) => [c.name, c.brand, c.asin, c.price, c.rating, c.reviews, c.bsr, c.fulfilment])
  const escape = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`
  const csv = [headers, ...rows].map((row) => row.map(escape).join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'competitoriq-demo-competitors.csv'
  link.click()
  URL.revokeObjectURL(url)
}

export function DemoDashboard({ result }: { result: AnalysisResult }) {
  const [active, setActive] = useState('overview')
  const [scrollProgress, setScrollProgress] = useState(0)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5] })
    NAV.forEach(({ id }) => { const element = document.getElementById(id); if (element) observer.observe(element) })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.classList.add('ciq-motion-ready')
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' })
    document.querySelectorAll('.dashboard-reveal').forEach((section) => revealObserver.observe(section))
    return () => {
      revealObserver.disconnect()
      document.documentElement.classList.remove('ciq-motion-ready')
    }
  }, [])

  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        const available = document.documentElement.scrollHeight - window.innerHeight
        setScrollProgress(available > 0 ? (window.scrollY / available) * 100 : 0)
        frame = 0
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="dashboard-shell min-h-dvh text-foreground">
      <div className="scroll-progress no-print" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress / 100})` }} /></div>
      <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-[244px] flex-col border-r border-white/[0.07] bg-[#080c16]/90 px-4 py-5 backdrop-blur-xl lg:flex">
        <Link href="/" className="flex items-center gap-3 rounded-xl px-2 py-1" aria-label="COMPETITORIQ home">
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan via-primary to-violet shadow-[0_0_22px_-5px_var(--primary)]"><Radar className="size-5 text-primary-foreground" /></span>
          <span className="leading-tight"><span className="block font-mono text-xs font-bold tracking-[0.16em]">COMPETITORIQ</span><span className="block text-[10px] text-muted-foreground">INTELLIGENCE SUITE</span></span>
        </Link>
        <div className="mt-10 px-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/70">Workspace</div>
        <nav aria-label="Dashboard sections" className="mt-3 flex flex-col gap-1">
          {NAV.map(({ id, label, icon: Icon }, i) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs transition ${active === id ? 'border border-cyan/15 bg-cyan/[0.08] text-cyan' : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground'}`}><Icon className="size-4"/><span className="flex-1">{label}</span>{active === id && <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_8px_var(--cyan)]" aria-hidden="true"/>}<span className="sr-only">Section {i + 1}</span></a>)}
        </nav>
        <div className="mt-auto rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.1] to-violet/[0.08] p-4">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-cyan"><ShieldCheck className="size-4" /></span>
          <p className="mt-3 text-xs font-medium">Demo workspace</p><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">Illustrative intelligence only. No live marketplace research.</p>
          <Link href="/" className="mt-3 inline-flex items-center gap-2 text-[10px] text-cyan hover:underline"><ArrowLeft className="size-3"/>Back to analysis</Link>
        </div>
        <div className="mt-4 flex items-center justify-between px-2 text-[9px] text-muted-foreground"><span>COMPETITORIQ v1.0</span><CircleHelp className="size-3" /></div>
      </aside>

      <div className="lg:pl-[244px]">
        <header className="no-print sticky top-0 z-20 border-b border-white/[0.07] bg-[#090d18]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between gap-3 px-4 md:px-7">
            <Link href="/" className="flex items-center gap-2 text-xs text-muted-foreground transition hover:text-foreground lg:hidden"><Radar className="size-4 text-cyan"/><span className="font-mono tracking-wider">COMPETITORIQ</span></Link>
            <div className="hidden items-center gap-2 text-[11px] text-muted-foreground lg:flex"><span>Workspace</span><span className="text-white/20">/</span><span className="text-foreground">Dashboard</span></div>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-full border border-emerald/20 bg-emerald/[0.06] px-2.5 py-1 text-[10px] text-emerald sm:flex"><span className="size-1.5 rounded-full bg-emerald"/>Demo environment</span>
              <button type="button" onClick={() => downloadCsv(result)} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] transition hover:bg-white/[0.07]" aria-label="Export competitor data as CSV"><Download className="size-3.5"/><span className="hidden sm:inline">Export CSV</span></button>
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] transition hover:bg-white/[0.07]" aria-label="Print or save dashboard report"><FileText className="size-3.5"/><span className="hidden sm:inline">Report</span></button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 pb-12 pt-6 md:px-7 md:pt-8">
          <div className="dashboard-hero mb-6 overflow-hidden rounded-2xl border border-white/[0.07] bg-[radial-gradient(ellipse_at_top_right,oklch(0.4_0.18_285_/_0.17),transparent_45%),linear-gradient(120deg,oklch(0.19_0.04_265_/_0.88),oklch(0.15_0.035_265_/_0.8))] p-5 md:p-7">
            <div className="relative z-[1] flex flex-wrap items-start justify-between gap-5">
              <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><DemoBadge/><span className="text-[10px] text-muted-foreground">Amazon India · Electronics · True wireless earbuds</span></div><h1 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Market intelligence <span className="text-gradient">dashboard</span></h1><p className="mt-2 max-w-2xl text-xs leading-relaxed text-muted-foreground md:text-sm">A decision-ready view of the opportunity for <strong className="font-medium text-foreground">{result.request.productName}</strong>. Sample data only — no live Amazon research.</p></div>
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/10 px-4 py-3"><span className="flex size-9 items-center justify-center rounded-lg bg-cyan/10 text-cyan"><Activity className="size-4"/></span><div><p className="text-[10px] text-muted-foreground">Analysis refreshed</p><p className="mt-0.5 text-xs font-medium">Demo snapshot · 12 months</p></div></div>
            </div>
            <div className="relative z-[1] mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4 text-[10px] text-muted-foreground"><span className="inline-flex items-center gap-1.5"><Command className="size-3 text-cyan"/>Prepared for sellers</span><span className="text-white/20">·</span><span className="inline-flex items-center gap-1.5"><Sparkles className="size-3 text-violet"/>AI-generated recommendations</span><span className="text-white/20">·</span><span className="inline-flex items-center gap-1.5"><ArrowDownToLine className="size-3 text-emerald"/>Exportable competitor data</span></div>
          </div>

          <nav aria-label="Dashboard sections" className="no-print sticky top-14 z-20 mb-7 -mx-4 overflow-x-auto border-y border-white/[0.07] bg-[#090d18]/85 px-4 py-2 backdrop-blur-xl lg:hidden"><ul className="flex min-w-max gap-1">{NAV.map(({ id, label }) => <li key={id}><a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`block whitespace-nowrap rounded-lg px-3 py-2 text-[11px] transition ${active === id ? 'bg-cyan/10 text-cyan' : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'}`}>{label}</a></li>)}</ul></nav>

          <div className="flex flex-col gap-12 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500">
            <OverviewSection result={result}/>
            <MarketSection result={result}/>
            <PricingSection result={result}/>
            <VoiceSection result={result}/>
            <ProductStrategy result={result}/>
          </div>
          <footer className="mt-12 border-t border-white/[0.07] pt-5 text-[10px] leading-relaxed text-muted-foreground"><p>DEMO DATA · This dashboard presents illustrative sample data and AI-generated estimates only. It is not live marketplace research and must not be used as verified market evidence. Confirm decisions with current, independent research.</p><p className="mt-2">Forecasts are estimates with uncertainty, not guaranteed outcomes. No Supabase credentials or service secrets are exposed in this demo view.</p></footer>
        </main>
      </div>
      <FloatingTools sections={NAV} />
    </div>
  )
}
