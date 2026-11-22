import {
  Activity,
  ArrowUpRight,
  AudioLines,
  BarChart3,
  Boxes,
  BrainCircuit,
  ChevronDown,
  CircleHelp,
  Crosshair,
  FileSearch,
  Radar,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react'

const modules = [
  {
    id: 'market',
    index: '01',
    title: 'Market research intelligence',
    description: 'Market size, category movement, competing brands, and positioning.',
    icon: BarChart3,
  },
  {
    id: 'pricing',
    index: '02',
    title: 'Pricing intelligence',
    description: 'Observed competitor prices, distribution, and historical movement.',
    icon: Crosshair,
  },
  {
    id: 'voice',
    index: '03',
    title: 'Customer voice',
    description: 'Review sentiment, recurring complaints, and unmet needs with source evidence.',
    icon: AudioLines,
  },
  {
    id: 'product',
    index: '04',
    title: 'Product intelligence',
    description: 'Feature comparisons, strengths, weaknesses, and differentiation gaps.',
    icon: Boxes,
  },
  {
    id: 'strategy',
    index: '05',
    title: 'Competitive strategy',
    description: 'Evidence-backed positioning, pricing, and launch recommendations.',
    icon: Target,
  },
  {
    id: 'agents',
    index: '06',
    title: 'Agent activity',
    description: 'Execution status and reports from the specialist and chief intelligence agents.',
    icon: BrainCircuit,
  },
]

function UnavailableValue({ label }: { label: string }) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-2 font-mono text-lg text-white/35" aria-label={`${label}: not available`}>
        —
      </p>
      <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-white/30">Not available</p>
    </div>
  )
}

function PendingPanel({ title, icon: Icon, text }: { title: string; icon: typeof FileSearch; text: string }) {
  return (
    <div className="flex min-h-32 items-center gap-4 rounded-xl border border-dashed border-white/10 bg-[#0a1020]/70 p-5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.06] text-cyan-200/70">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-sm font-medium text-white/80">{title}</h3>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-400">{text}</p>
      </div>
    </div>
  )
}

export function IntelligenceWorkspace() {
  return (
    <div className="min-h-dvh overflow-hidden bg-[#070b14] text-slate-100 selection:bg-cyan-300/20">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(34,211,238,0.08),transparent_38%),radial-gradient(ellipse_at_10%_45%,rgba(99,102,241,0.07),transparent_34%)]" />
      <div className="relative mx-auto flex min-h-dvh max-w-[1440px] flex-col lg:flex-row">
        <aside className="border-b border-white/[0.07] bg-[#090e19]/85 px-5 py-4 backdrop-blur-xl lg:sticky lg:top-0 lg:h-dvh lg:w-[248px] lg:shrink-0 lg:border-b-0 lg:border-r lg:px-4 lg:py-6">
          <a href="#top" className="flex items-center gap-3 rounded-xl px-2 py-1" aria-label="COMPETITORIQ dashboard">
            <span className="flex size-9 items-center justify-center rounded-xl border border-cyan-300/20 bg-gradient-to-br from-cyan-300/20 via-blue-500/15 to-violet-500/20 text-cyan-100 shadow-[0_0_28px_-12px_rgba(34,211,238,0.8)]">
              <Radar className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-mono text-[11px] font-bold tracking-[0.18em] text-white">COMPETITORIQ</span>
              <span className="mt-0.5 block text-[10px] text-slate-500">INTELLIGENCE SYSTEM</span>
            </span>
          </a>

          <div className="mt-7 hidden lg:block">
            <p className="px-3 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">Workspace</p>
            <nav aria-label="Dashboard modules" className="mt-3 flex flex-col gap-1">
              <a href="#overview" className="flex items-center gap-3 rounded-lg border border-cyan-300/15 bg-cyan-300/[0.07] px-3 py-2.5 text-xs text-cyan-100">
                <Sparkles className="size-4" aria-hidden="true" /> Overview
              </a>
              {modules.map(({ id, title, icon: Icon }) => (
                <a key={id} href={`#${id}`} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-slate-400 transition hover:bg-white/[0.04] hover:text-white">
                  <Icon className="size-4" aria-hidden="true" /> {title}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-8 hidden rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 lg:block">
            <div className="flex items-center gap-2 text-[11px] text-slate-300">
              <span className="size-1.5 rounded-full bg-amber-300/80" aria-hidden="true" /> Report not linked
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-slate-500">Completed research appears here from your existing Customer Intake submission.</p>
          </div>

          <nav aria-label="Dashboard modules" className="mt-4 flex gap-1 overflow-x-auto pb-1 lg:hidden">
            <a href="#overview" className="shrink-0 rounded-full border border-cyan-300/20 bg-cyan-300/[0.08] px-3 py-1.5 text-[11px] text-cyan-100">Overview</a>
            {modules.map(({ id, title }) => (
              <a key={id} href={`#${id}`} className="shrink-0 rounded-full border border-white/[0.07] px-3 py-1.5 text-[11px] text-slate-400">{title}</a>
            ))}
          </nav>
        </aside>

        <main id="top" className="min-w-0 flex-1 px-4 pb-12 pt-6 sm:px-6 lg:px-10 lg:pt-9">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-200/70">Market intelligence / workspace</p>
              <h1 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">Intelligence dashboard</h1>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/15 bg-amber-300/[0.05] px-3 py-1.5 text-[11px] text-amber-100/80">
              <span className="size-1.5 rounded-full bg-amber-300/80" aria-hidden="true" /> Awaiting analysis
            </div>
          </header>

          <section id="overview" className="scroll-mt-6 pt-7">
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(290px,0.8fr)]">
              <div className="relative overflow-hidden rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-[#101b2b] via-[#0b1322] to-[#101020] p-5 sm:p-7">
                <div className="pointer-events-none absolute -right-14 -top-20 size-64 rounded-full border border-cyan-200/[0.06]" />
                <div className="pointer-events-none absolute -right-5 -top-11 size-44 rounded-full border border-violet-200/[0.08]" />
                <div className="relative flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-100/75">Executive intelligence</span>
                  <span className="rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">No report selected</span>
                </div>
                <div className="relative mt-6 grid gap-7 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <h2 className="max-w-xl text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">Your market, decoded.</h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">This workspace is reserved for the analysis submitted through your existing n8n Customer Intake form. Product details are not collected here.</p>
                    <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-black/15 p-3.5 text-xs leading-relaxed text-slate-300/80">
                      <CircleHelp className="mt-0.5 size-4 shrink-0 text-cyan-200/70" aria-hidden="true" />
                      <p>Analysis findings will appear when a verified report is available. No market scores, prices, reviews, or agent results are shown without source data.</p>
                    </div>
                  </div>
                  <div className="mx-auto flex size-32 flex-col items-center justify-center rounded-full border border-dashed border-cyan-200/20 bg-cyan-200/[0.025] shadow-[0_0_60px_-36px_rgba(34,211,238,0.5)] sm:mx-0">
                    <span className="font-mono text-3xl text-white/40">N/A</span>
                    <span className="mt-1 text-[9px] uppercase tracking-[0.16em] text-slate-500">Opportunity</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#0c111d]/80 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">Report context</p>
                    <h2 className="mt-1 text-sm font-medium text-slate-200">Submission details</h2>
                  </div>
                  <FileSearch className="size-4 text-cyan-200/70" aria-hidden="true" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <UnavailableValue label="Product & category" />
                  <UnavailableValue label="Marketplace" />
                  <UnavailableValue label="Target price" />
                  <UnavailableValue label="Research objective" />
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[10px] text-slate-500">
                  <span>Analysis status</span><span className="font-mono text-amber-100/70">NOT LINKED</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
                  <span>Submitted / completed</span><span className="font-mono">— / —</span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
              {['Market opportunity', 'Product competitiveness', 'Launch readiness', 'Evidence coverage'].map((label) => (
                <div key={label} className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#0c111d]/75 px-4 py-3.5">
                  <span className="text-xs text-slate-400">{label}</span><span className="font-mono text-sm text-white/35">—</span>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-9 flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg border border-violet-300/15 bg-violet-300/[0.05] text-violet-200/70"><Activity className="size-4" aria-hidden="true" /></span>
            <div>
              <h2 className="text-sm font-semibold text-white">Research modules</h2>
              <p className="mt-0.5 text-[11px] text-slate-500">Live report sections · verified findings only</p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 xl:grid-cols-2">
            {modules.map(({ id, index, title, description, icon: Icon }) => (
              <details key={id} id={id} className="group scroll-mt-6 rounded-2xl border border-white/[0.07] bg-[#0c111d]/75 transition hover:border-cyan-200/15">
                <summary className="flex cursor-pointer list-none items-center gap-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-cyan-100/70"><Icon className="size-4" aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-slate-500">Module {index}</span>
                    <span className="mt-1 block text-sm font-medium text-slate-200">{title}</span>
                  </span>
                  <span className="mr-2 rounded-full border border-white/[0.07] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-slate-500">Pending data</span>
                  <ChevronDown className="size-4 shrink-0 text-slate-500 transition group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="flex flex-col gap-3 border-t border-white/[0.06] p-4 sm:p-5">
                  <p className="text-xs leading-relaxed text-slate-400">{description}</p>
                  <PendingPanel title="No verified findings available" icon={ShieldAlert} text="This section will populate from the linked analysis and its supporting evidence. Forecasts and historical values will only appear when the source records support them." />
                </div>
              </details>
            ))}
          </div>

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5 text-[10px] text-slate-500">
            <span>COMPETITORIQ · Decision support grounded in research evidence</span>
            <span className="inline-flex items-center gap-1.5"><ArrowUpRight className="size-3" aria-hidden="true" /> Data integrity mode</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
