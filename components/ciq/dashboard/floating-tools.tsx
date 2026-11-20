'use client'

import { useEffect, useState } from 'react'
import { ArrowUp, ChevronRight, Compass, MessageSquareText, Sparkles, X } from 'lucide-react'

type NavItem = { id: string; label: string }

export function FloatingTools({ sections }: { sections: NavItem[] }) {
  const [panel, setPanel] = useState<'quick' | 'assistant' | null>(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 480)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div className="no-print fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-7 sm:right-7">
      {panel === 'quick' && <div role="region" className="w-64 rounded-2xl border border-white/10 bg-[#0b1120]/95 p-3 shadow-2xl backdrop-blur-xl" aria-label="Quick dashboard navigation">
        <div className="mb-2 flex items-center justify-between px-1"><p className="text-xs font-semibold">Jump to section</p><button type="button" onClick={() => setPanel(null)} aria-label="Close quick navigation" className="rounded-md p-1 text-muted-foreground transition hover:bg-white/10 hover:text-foreground"><X className="size-3.5" /></button></div>
        <nav className="grid gap-1">{sections.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={() => setPanel(null)} className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-muted-foreground transition hover:bg-cyan/[0.08] hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"><span>{label}</span><ChevronRight className="size-3.5" /></a>)}</nav>
      </div>}
      {panel === 'assistant' && <section role="region" className="w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-violet/25 bg-[#0b1120]/95 p-4 shadow-2xl backdrop-blur-xl" aria-labelledby="assistant-panel-title">
        <div className="flex items-start justify-between gap-3"><span className="flex size-9 items-center justify-center rounded-xl bg-violet/10 text-violet"><Sparkles className="size-4" /></span><button type="button" onClick={() => setPanel(null)} aria-label="Close AI intelligence assistant panel" className="rounded-md p-1 text-muted-foreground transition hover:bg-white/10 hover:text-foreground"><X className="size-3.5" /></button></div>
        <h2 id="assistant-panel-title" className="mt-3 text-sm font-semibold">AI Intelligence Assistant</h2>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">This demo workspace is not connected to a live assistant. Explore the sample recommendations and clearly marked demo data across the dashboard.</p>
        <a href="#strategy" onClick={() => setPanel(null)} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-cyan transition hover:text-foreground">View strategic recommendations<ChevronRight className="size-3.5" /></a>
      </section>}
      <div className="flex items-center gap-2">
        {showTop && <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-[#111a2b]/90 text-muted-foreground shadow-lg backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-cyan/30 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"><ArrowUp className="size-4" /></button>}
        <button type="button" onClick={() => setPanel((current) => current === 'quick' ? null : 'quick')} aria-expanded={panel === 'quick'} aria-label="Open quick dashboard navigation" className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-[#111a2b]/90 text-muted-foreground shadow-lg backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-cyan/30 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"><Compass className="size-4" /></button>
        <button type="button" onClick={() => setPanel((current) => current === 'assistant' ? null : 'assistant')} aria-expanded={panel === 'assistant'} aria-label="Open AI Intelligence Assistant" className="group flex size-11 items-center justify-center rounded-full border border-violet/30 bg-gradient-to-br from-primary/30 to-violet/25 text-cyan shadow-[0_0_24px_-10px_var(--violet)] transition hover:scale-105 hover:shadow-[0_0_28px_-6px_var(--violet)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"><MessageSquareText className="size-4 transition-transform group-hover:-rotate-6" /></button>
      </div>
    </div>
  )
}
