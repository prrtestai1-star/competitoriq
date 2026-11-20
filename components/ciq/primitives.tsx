import type { LucideIcon } from 'lucide-react'
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Trend } from '@/lib/types'
import { cn } from '@/lib/utils'

export const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`

export function GlassCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('glass rounded-2xl p-5 md:p-6', className)}>{children}</div>
}

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-amber/40 bg-amber/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber',
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-amber" aria-hidden="true" />
      Demo data
    </span>
  )
}

export function SectionHeader({
  id,
  index,
  icon: Icon,
  title,
  description,
  demo,
  action,
}: {
  id: string
  index: string
  icon: LucideIcon
  title: string
  description: string
  demo?: boolean
  action?: React.ReactNode
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="flex items-start gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_24px_-6px_var(--primary)]">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Module {index}</p>
          <h2 id={id} className="text-xl font-semibold tracking-tight text-balance md:text-2xl">
            {title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground text-pretty">{description}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {demo && <DemoBadge />}
        {action}
      </div>
    </div>
  )
}

export function ScoreRing({
  value,
  progress = value,
  size = 160,
  stroke = 12,
  label,
  color = 'var(--primary)',
}: {
  value: number
  progress?: number
  size?: number
  stroke?: number
  label?: string
  color?: string
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (progress / 100) * c
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" role="img" aria-label={`${label ?? 'Score'}: ${value} out of 100`}>
        <defs>
          <linearGradient id={`ring-${size}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--cyan)" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="oklch(1 0 0 / 0.08)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#ring-${size})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ filter: `drop-shadow(0 0 8px ${color})`, transition: 'stroke-dashoffset 1.2s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn('font-mono font-semibold tabular-nums', size <= 72 ? 'text-sm' : 'text-4xl')}>{value}</span>
        {label && <span className={cn('text-muted-foreground', size <= 72 ? 'text-[8px]' : 'text-xs')}>{label}</span>}
      </div>
    </div>
  )
}

export function MetricBar({
  label,
  value,
  color = 'var(--primary)',
  hint,
}: {
  label: string
  value: number
  color?: string
  hint?: string
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="font-mono text-sm font-semibold tabular-nums">
          {value}
          <span className="text-muted-foreground">/100</span>
        </span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-white/5"
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full"
          style={{ width: `${value}%`, background: color, boxShadow: `0 0 12px ${color}` }}
        />
      </div>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function TrendIcon({ trend, className }: { trend: Trend; className?: string }) {
  if (trend === 'up') return <ArrowUpRight className={cn('size-4 text-emerald', className)} aria-label="Trending up" />
  if (trend === 'down') return <ArrowDownRight className={cn('size-4 text-destructive', className)} aria-label="Trending down" />
  return <ArrowRight className={cn('size-4 text-muted-foreground', className)} aria-label="Stable" />
}

export function BulletList({
  items,
  tone = 'primary',
}: {
  items: string[]
  tone?: 'primary' | 'emerald' | 'destructive' | 'violet' | 'cyan' | 'amber'
}) {
  const dot = {
    primary: 'bg-primary',
    emerald: 'bg-emerald',
    destructive: 'bg-destructive',
    violet: 'bg-violet',
    cyan: 'bg-cyan',
    amber: 'bg-amber',
  }[tone]
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed">
          <span className={cn('mt-2 size-1.5 shrink-0 rounded-full', dot)} aria-hidden="true" />
          <span className="text-foreground/90">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function CardTitle({ children, icon: Icon }: { children: React.ReactNode; icon?: LucideIcon }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
      {Icon && <Icon className="size-4 text-cyan" aria-hidden="true" />}
      {children}
    </h3>
  )
}

export const chartTooltipStyle = {
  contentStyle: {
    background: 'oklch(0.18 0.035 265 / 0.95)',
    border: '1px solid oklch(1 0 0 / 0.1)',
    borderRadius: 12,
    fontSize: 12,
    color: 'var(--foreground)',
  },
  labelStyle: { color: 'var(--muted-foreground)', marginBottom: 4 },
  itemStyle: { padding: 0 },
}
