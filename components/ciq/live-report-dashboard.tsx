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
  const [hovered, setHovered] = useState(false)
  const [touchPinned, setTouchPinned] = useState(false)
  const colors = { cyan: '#67e8f9', violet: '#c4b5fd', emerald: '#6ee7b7' }
  const color = colors[accent]
  const safeValue = Math.max(0, Math.min(100, value))
  const engaged = hovered || touchPinned
  // The gauge sweeps left-to-right across its 180° arc: 0% = left, 50% = top, 100% = right.
  // On hover/touch, the needle moves to the report's actual percentage; on pointer leave it returns to zero.
  const angle = engaged ? 90 - safeValue * 1.8 : 90
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#101b2d] via-[#0c192a] to-[#091322] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_18px_55px_-24px_rgba(34,211,238,.5)]">
      <div className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full opacity-15 blur-2xl" style={{ background: color }} />
      <div className="relative flex items-center justify-between gap-3">
        <div className="min-w-0"><p className="text-[11px] font-semibold uppercase tracking-[.16em] text-slate-400">{label}</p><p className="mt-2 text-3xl font-semibold tabular-nums text-white">{Math.round(safeValue)}<span className="text-base text-slate-500">%</span></p><p className="mt-1 max-w-[180px] text-xs leading-5 text-slate-400">{detail}</p><p className="mt-3 font-mono text-[9px] uppercase tracking-[.18em]" style={{ color }}>{engaged ? 'Scan complete · reading locked' : 'Hover or tap dial to scan'}</p></div>
        <button type="button" aria-label={label + ' meter: hover or tap to animate to ' + Math.round(safeValue) + ' percent'} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true) }} onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false) }} onPointerDown={(event) => { if (event.pointerType !== 'mouse') setTouchPinned(v => !v) }} onBlur={() => setTouchPinned(false)} className="relative w-36 shrink-0 cursor-crosshair rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan">
          <svg viewBox="0 0 140 100" role="img" aria-hidden="true" className="w-full select-none overflow-visible">
            <defs><linearGradient id={'meter-' + accent} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={color} stopOpacity=".45"/><stop offset="100%" stopColor={color}/></linearGradient><filter id={'glow-' + accent} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
            <path d="M 15 78 A 55 55 0 0 1 125 78" fill="none" stroke="rgba(148,163,184,.2)" strokeWidth="9" strokeLinecap="round"/>
            <path d="M 15 78 A 55 55 0 0 1 125 78" fill="none" stroke={'url(#meter-' + accent + ')'} strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray={(engaged ? safeValue : 0) + ' 100'} className="transition-all duration-700 ease-out"/>
            {Array.from({ length: 11 }, (_, i) => { const a = (-180 + i * 18) * Math.PI / 180; return <line key={i} x1={70 + Math.cos(a) * 43} y1={78 + Math.sin(a) * 43} x2={70 + Math.cos(a) * 49} y2={78 + Math.sin(a) * 49} stroke="rgba(203,213,225,.55)" strokeWidth="1.5"/> })}
            <line x1="70" y1="78" x2="70" y2="27" stroke={color} strokeWidth="4" strokeLinecap="round" filter={'url(#glow-' + accent + ')'} transform={'rotate(' + angle + ' 70 78)'} className="transition-transform duration-700 ease-out"/>
            <circle cx="70" cy="78" r="8" fill={color} filter={'url(#glow-' + accent + ')'} /><circle cx="70" cy="78" r="3" fill="#071323"/>
            <circle cx="70" cy="27" r="3.5" fill={color} filter={'url(#glow-' + accent + ')'} transform={'rotate(' + angle + ' 70 78)'} className="transition-transform duration-700 ease-out"/><text x="70" y="97" textAnchor="middle" fill="rgba(148,163,184,.75)" fontSize="7" letterSpacing="1.6">LIVE METER</text>
          </svg>
        </button>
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


const AGENT_VISUALS = [
  { id: 'AG01', title: 'Product intelligence', kind: 'orbit', color: '#67e8f9' },
  { id: 'AG02', title: 'Competitor & pricing', kind: 'radar', color: '#c4b5fd' },
  { id: 'AG03', title: 'Customer voice', kind: 'wave', color: '#6ee7b7' },
  { id: 'AG04', title: 'Market opportunities', kind: 'network', color: '#fbbf24' },
  { id: 'AG05', title: 'Strategy & recommendations', kind: 'route', color: '#fb8bb5' },
] as const

function AgentMotionPanel({ content }: { content: string }) {
  return (
    <section className="space-y-4">
      <div><p className="font-mono text-[10px] uppercase tracking-[.24em] text-cyan">Autonomous agent systems</p><h2 className="mt-1 text-xl font-semibold">Five intelligence engines</h2><p className="mt-1 text-xs text-slate-500">Hover or tap a panel to activate its visual sequence. Status is inferred from the report text, not from animation.</p></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {AGENT_VISUALS.map((agent) => {
          const index = content.search(new RegExp(agent.id, 'i'))
          const excerpt = index >= 0 ? content.slice(index, index + 700) : ''
          const limited = /failed|error|needs.?input|not retrieved|no data/i.test(excerpt)
          return (
            <article key={agent.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#081526] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_18px_55px_-25px_rgba(34,211,238,.35)]">
              <div className="flex items-start justify-between gap-3"><div><p className="font-mono text-[10px] tracking-[.22em]" style={{color:agent.color}}>{agent.id} / NODE</p><h3 className="mt-2 text-sm font-semibold text-white">{agent.title}</h3></div><span className={'rounded-full border px-2 py-1 text-[9px] uppercase tracking-wider ' + (limited ? 'border-amber-400/30 text-amber-300' : excerpt ? 'border-emerald-400/30 text-emerald-300' : 'border-slate-500/30 text-slate-400')}>{limited ? 'Limited' : excerpt ? 'Report found' : 'Not reported'}</span></div>
              <button type="button" aria-label={'Activate ' + agent.id + ' animation'} className="relative mt-5 flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#050e1b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan">
                {agent.kind === 'orbit' && <><div className="absolute size-24 rounded-full border border-dashed group-hover:animate-spin" style={{borderColor:agent.color,animationDuration:'9s'}}/><div className="absolute size-16 rounded-full border" style={{borderColor:agent.color+'99'}}/><div className="size-4 rounded-full shadow-[0_0_22px_currentColor]" style={{background:agent.color,color:agent.color}}/><span className="absolute left-[28%] top-[24%] size-2 rounded-full animate-ping" style={{background:agent.color}}/></>}
                {agent.kind === 'radar' && <><div className="absolute size-28 rounded-full border" style={{borderColor:agent.color+'70'}}/><div className="absolute size-20 rounded-full border border-dashed" style={{borderColor:agent.color+'80'}}/><div className="absolute size-12 rounded-full border" style={{borderColor:agent.color}}/><div className="absolute h-14 w-14 origin-bottom rounded-t-full opacity-40 group-hover:animate-spin" style={{background:'conic-gradient(from 0deg, transparent, '+agent.color+')',animationDuration:'2s'}}/><div className="absolute h-px w-28 rotate-[-25deg]" style={{background:agent.color,boxShadow:'0 0 12px '+agent.color}}/></>}
                {agent.kind === 'wave' && <div className="flex h-20 items-center gap-1">{Array.from({length:24},(_,i)=><span key={i} className="w-1 rounded-full" style={{height:(12+Math.abs(Math.sin(i*.75))*58)+'px',background:agent.color,animation:'ciq-agent-wave '+(.45+(i%5)*.12)+'s ease-in-out infinite alternate',animationDelay:(i*25)+'ms'}}/>)}</div>}
                {agent.kind === 'network' && <svg viewBox="0 0 240 120" className="h-full w-full"><g stroke={agent.color} strokeOpacity=".6" fill="none"><path d="M35 60 85 25 125 70 180 30 205 85 125 70 85 100 35 60" strokeDasharray="4 5"/></g>{[[35,60],[85,25],[125,70],[180,30],[205,85],[85,100]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill={agent.color}><animate attributeName="r" values="3;6;3" dur={(1+i*.2)+'s'} repeatCount="indefinite"/></circle>)}</svg>}
                {agent.kind === 'route' && <div className="relative h-20 w-4/5"><div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed" style={{borderColor:agent.color}}/><span className="absolute left-0 top-1/2 -translate-y-1/2 text-xl transition-all duration-1000 group-hover:left-[calc(100%-24px)]">🚗</span><span className="absolute right-0 top-1/2 size-3 -translate-y-1/2 rounded-full border-2" style={{borderColor:agent.color}}/></div>}
              </button>
              <p className="mt-3 text-xs leading-5 text-slate-400">{excerpt ? excerpt.replace(/\s+/g,' ').slice(0,190)+'…' : 'No dedicated output for this agent was identified in the report.'}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function RecommendationMotion({ content }: { content: string }) {
  const index = content.search(/recommendation|immediate actions|strategic opportunities/i)
  const excerpt = index >= 0 ? content.slice(index,index+420) : ''
  return <section className="rounded-2xl border border-pink-300/20 bg-gradient-to-br from-[#101427] to-[#071323] p-5 md:p-7">
    <p className="font-mono text-[10px] uppercase tracking-[.24em] text-pink-300">Decision pathway</p><h2 className="mt-1 text-xl font-semibold">Recommendation route</h2>
    <div className="group relative mt-6 h-28 overflow-hidden rounded-xl border border-white/10 bg-[#050d19]">
      <div className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-pink-300/50"/>
      <span className="absolute left-[8%] top-1/2 size-3 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_15px_#67e8f9]"/>
      <span className="absolute right-[8%] top-1/2 size-4 -translate-y-1/2 rounded-full border-2 border-pink-300"/>
      <span className="absolute left-[8%] top-1/2 -translate-y-1/2 text-2xl transition-all duration-1000 group-hover:left-[84%]">🚗</span>
      <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] tracking-[.2em] text-pink-200/50">HOVER OR TAP TO DRIVE THE STRATEGY PATH</span>
    </div>
    <p className="mt-4 text-sm leading-6 text-slate-300">{excerpt ? excerpt.replace(/\s+/g,' ').slice(0,320) : 'No recommendation section was detected in the report.'}</p>
  </section>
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
      <AgentMotionPanel content={data.report.outputText} />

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

      <RecommendationMotion content={data.report.outputText} />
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
