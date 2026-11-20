'use client'

import { useEffect, useId, useRef, useState } from 'react'

interface AnimatedGaugeProps {
  value: number
  label: string
  explanation: string
  size?: 'large' | 'small'
}

export function AnimatedGauge({ value, label, explanation, size = 'small' }: AnimatedGaugeProps) {
  const id = useId().replace(/:/g, '')
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [score, setScore] = useState(0)
  const large = size === 'large'
  const clampedValue = Math.min(100, Math.max(0, value))

  useEffect(() => {
    const node = root.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScore(clampedValue)
      setActive(true)
      return
    }
    if (!('IntersectionObserver' in window)) {
      setScore(clampedValue)
      setActive(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true)
        observer.disconnect()
      }
    }, { threshold: 0.2 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [clampedValue])

  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScore(clampedValue)
      return
    }
    let frame = 0
    const startedAt = performance.now()
    const duration = 1100
    const animate = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setScore(Math.round(clampedValue * eased))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [active, clampedValue])

  const radius = large ? 70 : 54
  const circumference = Math.PI * radius
  const dashOffset = circumference * (1 - (active ? clampedValue : 0) / 100)
  const viewWidth = large ? 180 : 144
  const viewHeight = large ? 104 : 94
  const centerX = viewWidth / 2
  const centerY = large ? 84 : 77
  const width = large ? 'w-full max-w-[280px]' : 'w-full max-w-[190px]'

  return (
    <div
      ref={root}
      tabIndex={0}
      className={`group relative flex min-w-0 flex-col items-center rounded-xl px-2 py-2 outline-none transition duration-300 hover:bg-white/[0.025] focus-visible:ring-2 focus-visible:ring-cyan/70 ${width}`}
      aria-label={`${label}: ${value} out of 100. ${explanation}`}
      aria-describedby={`${id}-tooltip`}
    >
      <svg viewBox={`0 0 ${viewWidth} ${viewHeight}`} className="w-full overflow-visible" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--cyan)" />
            <stop offset="55%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--violet)" />
          </linearGradient>
          <filter id={`${id}-glow`} x="-30%" y="-50%" width="160%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <path
          d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${centerX + radius} ${centerY}`}
          fill="none" stroke="oklch(1 0 0 / 0.09)" strokeWidth={large ? 10 : 8} strokeLinecap="round"
        />
        <path
          d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${centerX + radius} ${centerY}`}
          fill="none" stroke={`url(#${id}-gradient)`} strokeWidth={large ? 10 : 8} strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={dashOffset}
          filter={`url(#${id}-glow)`} className="transition-[stroke-dashoffset,filter] duration-1000 ease-out group-hover:brightness-125"
        />
        <circle cx={centerX} cy={centerY} r={large ? 3 : 2.5} fill="var(--cyan)" className="drop-shadow-[0_0_5px_var(--cyan)]" />
      </svg>
      <div className={`flex flex-col items-center ${large ? '-mt-8' : '-mt-6'}`}>
        <span className={`font-mono font-semibold tabular-nums tracking-tight ${large ? 'text-4xl md:text-5xl' : 'text-2xl'}`}>
          {score}<span className="ml-0.5 text-sm font-medium text-muted-foreground">/100</span>
        </span>
        <span className={`mt-1 text-center font-medium text-foreground/90 ${large ? 'text-sm' : 'text-xs'}`}>{label}</span>
      </div>
      <span
        id={`${id}-tooltip`}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-56 -translate-x-1/2 rounded-lg border border-cyan/20 bg-background/95 p-3 text-left text-xs opacity-0 shadow-[0_0_24px_-10px_var(--cyan)] backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <span className="block font-semibold text-foreground">{label} · {value}/100</span>
        <span className="mt-1 block leading-relaxed text-muted-foreground">{explanation}</span>
      </span>
    </div>
  )
}
