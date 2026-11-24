'use client'

import { useState } from 'react'
import { ArrowLeft, Clock3, FileText, ShieldAlert, Sparkles, Activity, Radar, Crosshair } from 'lucide-react'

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

function IntelligenceField() {
  const [pointer, setPointer] = useState({ x: 50, y: 50 })
  const [active, setActive] = useState(false)
  const angle = (pointer.x - 50) * 1.45
  return (
    <section
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        setPointer({
          x: Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)),
          y: Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)),
        })
      }}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => { setActive(false); setPointer({ x: 50, y: 50 }) }}
      className="relative isolate overflow-hidden rounded-3xl border border-cyan/20 bg-[#071323] px-6 py-7 shadow-[0_25px_90px_-35px_rgba(34,211,238,.25)] md:px-9"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(103,232,249,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(103,232,249,.08) 1px,transparent 1px)', backgroundSize: '34px 34px' }} />
      <div className="pointer-events-none absolute -inset-24 opacity-70 transition-transform duration-200" style={{ background: 'radial-gradient(420px circle at ' + pointer.x + '% ' + pointer.y + '%, rgba(34,211,238,.18), transparent 65%)' }} />
      <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_320px]">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.25em] text-cyan"><Activity className="size-4" /> Intelligence interface</div>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Market signal monitor</h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">Explore the live intelligence environment. Move your pointer across this panel to steer the scanner and illuminate the radar field.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="rounded-xl border border-cyan/20 bg-cyan/[0.07] px-4 py-3"><div className="text-[10px] uppercase tracking-wider text-slate-400">Agent status</div><div className="mt-1 flex items-center gap-2 text-sm font-semibold text-white"><span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.9)]" /> Connected</div></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"><div className="text-[10px] uppercase tracking-wider text-slate-400">Pointer tracking</div><div className="mt-1 text-sm font-semibold text-white">{active ? 'Active · ' + Math.round(pointer.x) + '% / ' + Math.round(pointer.y) + '%' : 'Standby'}</div></div>
          </div>
          <p className="mt-5 text-[11px] text-slate-500">Visual interaction only — the scanner position is not a market score or investment signal.</p>
        </div>
        <div className="relative mx-auto flex aspect-square w-full max-w-[290px] items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-cyan/20" />
          <div className="absolute inset-[9%] rounded-full border border-cyan/20" />
          <div className="absolute inset-[19%] rounded-full border border-dashed border-cyan/25" />
          <div className="absolute inset-[29%] rounded-full border border-cyan/20" />
          <div className="absolute inset-[39%] rounded-full border border-cyan/25 bg-cyan/[0.04]" />
          <div className="absolute inset-0 rounded-full" style={{ background: 'conic-gradient(from 0deg, transparent 0deg, rgba(34,211,238,.02) 230deg, rgba(34,211,238,.28) 300deg, transparent 360deg)', transform: 'rotate(' + (pointer.x * 2.4) + 'deg)', transition: 'transform 180ms ease-out' }} />
          <div className="absolute left-1/2 top-1/2 h-[46%] w-px origin-bottom bg-gradient-to-t from-cyan via-cyan/70 to-transparent shadow-[0_0_12px_rgba(34,211,238,.9)]" style={{ transform: 'translate(-50%,-100%) rotate(' + angle + 'deg)', transition: 'transform 160ms ease-out' }} />
          <div className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan bg-[#071323] shadow-[0_0_18px_rgba(34,211,238,.9)]" />
          <div className="absolute left-[18%] top-[28%] size-2 rounded-full bg-violet-300 shadow-[0_0_15px_rgba(196,181,253,.9)]" />
          <div className="absolute right-[20%] top-[37%] size-1.5 rounded-full bg-cyan shadow-[0_0_12px_rgba(34,211,238,.9)]" />
          <div className="absolute bottom-[21%] left-[31%] size-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.9)]" />
          <div className="relative z-10 text-center"><Radar className="mx-auto size-7 text-cyan" /><div className="mt-2 font-mono text-xs tracking-[.25em] text-white">SCANNING</div><div className="mt-1 text-[9px] uppercase tracking-widest text-slate-500">Pointer reactive</div></div>
          <Crosshair className="absolute right-2 top-2 size-4 text-cyan/60" />
        </div>
      </div>
    </section>
  )
}


function ReportMeter({ label, value, detail, accent }: { label: string; value: number; detail: string; accent: 'cyan' | 'violet' | 'emerald' }) {
  const [pointerAngle, setPointerAngle] = useState<number | null>(null)
  const [tracking, setTracking] = useState(false)
  const colors = { cyan: '#67e8f9', violet: '#c4b5fd', emerald: '#6ee7b7' }
  const color = colors[accent]
  const safeValue = Math.max(0, Math.min(100, value))
  const readingAngle = pointerAngle ?? (-180 + safeValue * 1.8)

  function trackPointer(event: React.PointerEvent<SVGSVGElement>) {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 120
    const y = ((event.clientY - rect.top) / rect.height) * 82
    const degrees = Math.atan2(y - 70, x - 60) * 180 / Math.PI
    setPointerAngle(Math.max(-180, Math.min(0, degrees)))
    setTracking(true)
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#101b2d] via-[#0c192a] to-[#091322] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_18px_55px_-24px_rgba(34,211,238,.5)]">
      <div className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full opacity-15 blur-2xl" style={{ background: color }} />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.22) 1px,transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="relative flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-white">{Math.round(safeValue)}<span className="text-base text-slate-500">%</span></p>
          <p className="mt-1 max-w-[180px] text-xs leading-5 text-slate-400">{detail}</p>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[.18em]" style={{ color }}>{tracking ? 'Pointer lock · engaged' : 'Hover dial to scan'}</p>
        </div>
        <div className="relative w-32 shrink-0">
          <svg viewBox="0 0 120 88" role="img" aria-label={label + ' interactive meter: ' + Math.round(safeValue) + ' percent'} className="w-full touch-pan-y select-none" onPointerMove={trackPointer} onPointerEnter={() => setTracking(true)} onPointerLeave={() => { setTracking(false); setPointerAngle(null) }}>
            <defs>
              <linearGradient id={'meter-' + accent} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={color} stopOpacity=".45" /><stop offset="100%" stopColor={color} /></linearGradient>
              <filter id={'glow-' + accent} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.8" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <path d="M 10 70 A 50 50 0 0 1 110 70" fill="none" stroke="rgba(148,163,184,.16)" strokeWidth="8" strokeLinecap="round" />
            <path d="M 10 70 A 50 50 0 0 1 110 70" fill="none" stroke={'url(#meter-' + accent + ')'} strokeWidth="8" strokeLinecap="round" pathLength="100" strokeDasharray={safeValue + ' 100'} />
            {Array.from({ length: 11 }, (_, i) => {
              const a = (-180 + i * 18) * Math.PI / 180
              const x1 = 60 + Math.cos(a) * 39
              const y1 = 70 + Math.sin(a) * 39
              const x2 = 60 + Math.cos(a) * 45
              const y2 = 70 + Math.sin(a) * 45
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(203,213,225,.45)" strokeWidth="1.2" />
            })}
            <line x1="60" y1="70" x2="60" y2="23" stroke={color} strokeWidth="2.4" strokeLinecap="round" filter={'url(#glow-' + accent + ')'} transform={'rotate(' + readingAngle + ' 60 70)'} className="transition-transform duration-100 ease-out" />
            <circle cx="60" cy="70" r="5.5" fill={color} filter={'url(#glow-' + accent + ')'} />
            <circle cx="60" cy="70" r="2" fill="#071323" />
            <text x="60" y="85" textAnchor="middle" fill="rgba(148,163,184,.75)" fontSize="6" letterSpacing="1.4">LIVE METER</text>
            <circle cx="60" cy="70" r="48" fill="none" stroke={color} strokeOpacity=".12" strokeWidth="1" strokeDasharray="2 7"><animateTransform attributeName="transform" type="rotate" from="0 60 70" to="360 60 70" dur="18s" repeatCount="indefinite" /></circle>
          </svg>
        </div>
      </div>
    </div>
  )
}

function ReportMeters({ content }: { content: string }) {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  const headings = (content.match(/^#{1,3}\s/gm) || []).length
  const links = (content.split('https://').length - 1) + (content.split('http://').length - 1)
  const depth = Math.min(100, Math.round((words / 700) * 100))
  const structure = Math.min(100, Math.round((headings / 8) * 100))
  const sources = Math.min(100, Math.round((links / 5) * 100))
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="font-mono text-[10px] uppercase tracking-[.24em] text-cyan">Report diagnostics</p><h2 className="mt-1 text-xl font-semibold">Intelligence meters</h2></div>
        <p className="text-[11px] text-slate-500">Pointer-reactive · calculated from this report</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ReportMeter label="Content depth" value={depth} detail={words.toLocaleString('en-IN') + ' words · relative to 700-word reference'} accent="cyan" />
        <ReportMeter label="Section structure" value={structure} detail={headings + ' detected headings · relative to 8-section reference'} accent="violet" />
        <ReportMeter label="Source links" value={sources} detail={links + ' URLs found in report · relative to 5-link reference'} accent="emerald" />
      </div>
      <p className="text-[10px] leading-4 text-slate-500">These meters describe report composition only. They are not market opportunity, pricing confidence, or agent accuracy scores.</p>
    </section>
  )
}

function ReportBody({ content }: { content: string }) {
  const lines = content.split(/\r?\n/)
  return (
    <div className="space-y-3 text-sm leading-7 text-foreground/90">
      {lines.map((line, index) => {
        const value = line.trim()
        if (!value || value === '---') return null
        if (value.startsWith('# ')) return <h2 key={index} className="border-b border-border pb-3 pt-5 text-xl font-semibold tracking-tight">{value.replace(/^#\s*/, '')}</h2>
        if (value.startsWith('## ')) return <h3 key={index} className="pt-5 text-lg font-semibold text-cyan">{value.replace(/^##\s*/, '')}</h3>
        if (value.startsWith('### ')) return <h4 key={index} className="pt-3 font-semibold">{value.replace(/^###\s*/, '')}</h4>
        if (/^[-*]\s/.test(value)) return <p key={index} className="pl-4 before:mr-2 before:text-cyan before:content-['•']">{value.replace(/^[-*]\s*/, '').replace(/\*\*/g, '')}</p>
        if (/^\d+\.\s/.test(value)) return <p key={index} className="pl-2">{value.replace(/\*\*/g, '')}</p>
        return <p key={index}>{value.replace(/\*\*/g, '').replace(/\*/g, '')}</p>
      })}
    </div>
  )
}

export function LiveReportDashboard({ data, onReset }: { data: LiveReportData; onReset: () => void }) {
  const isComplete = data.report.status.toLowerCase() === 'completed'
  const date = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' }).format(new Date(data.report.createdAt))
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">COMPETITORIQ / LIVE INTELLIGENCE</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Your market intelligence</h1>
          <p className="mt-2 text-sm text-muted-foreground">Research report generated by your Chief Intelligence Agent</p>
        </div>
        <button onClick={onReset} className="inline-flex items-center gap-2 rounded-lg border border-input px-4 py-2 text-sm transition hover:bg-white/5">
          <ArrowLeft className="size-4" /> New analysis
        </button>
      </header>

      <IntelligenceField />
      <ReportMeters content={data.report.outputText} />

      <section className="grid gap-4 md:grid-cols-3">
        <div className="glass rounded-2xl border border-border p-5 md:col-span-1">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Analysed product</p>
          <h2 className="mt-2 text-xl font-semibold">{data.analysis.productName}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{data.analysis.category || 'Category not supplied'}</p>
          <p className="mt-1 text-xs text-muted-foreground">{data.analysis.marketplace || 'Marketplace not supplied'}</p>
        </div>
        <div className="glass rounded-2xl border border-border p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Target price</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">{data.analysis.currency} {Number(data.analysis.targetPrice || 0).toLocaleString('en-IN')}</p>
          <p className="mt-1 text-xs text-muted-foreground">Customer-submitted target</p>
        </div>
        <div className="glass rounded-2xl border border-border p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Agent report status</p>
          <p className="mt-2 text-2xl font-semibold capitalize">{data.report.status.replaceAll('_', ' ')}</p>
          <p className="mt-1 text-xs text-muted-foreground">Analysis record: {data.analysisStatus}</p>
        </div>
      </section>

      <section className="rounded-2xl border border-cyan/20 bg-gradient-to-br from-cyan/[0.08] via-card to-violet/[0.06] p-5 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="size-4 text-cyan" /> Consolidated intelligence report</div>
          <span className="inline-flex items-center gap-2 text-xs text-muted-foreground"><Clock3 className="size-3.5" /> {date}</span>
        </div>
        {!isComplete && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber/30 bg-amber/10 p-4 text-sm text-amber">
            <ShieldAlert className="mt-0.5 size-4 shrink-0" />
            <p>This report is marked “{data.report.status.replaceAll('_', ' ')}” by the agent. Review its stated limitations before relying on its recommendations.</p>
          </div>
        )}
        <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground"><FileText className="size-3.5" /> Report ID: {data.report.id}</div>
        <article className="mt-4 rounded-xl border border-border bg-background/50 p-4 md:p-6">
          <ReportBody content={data.report.outputText} />
        </article>
        <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
          COMPETITORIQ insights are AI-generated decision support. Any unverified inputs, missing evidence, and confidence limitations stated by the agents should be considered before making business decisions.
        </p>
      </section>
    </div>
  )
}
