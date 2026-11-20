'use client'

import { useEffect, useId, useRef, useState } from 'react'
import type { PointerEvent } from 'react'

interface AnimatedGaugeProps {
  value: number
  label: string
  explanation: string
  size?: 'large' | 'small'
}

export function AnimatedGauge({ value, label, explanation, size = 'small' }: AnimatedGaugeProps) {
  const id = useId().replace(/:/g, '')
  const root = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const animationFrame = useRef(0)
  const targetAngle = useRef(Math.min(100, Math.max(0, value)) * 1.8)
  const [active, setActive] = useState(false)
  const [score, setScore] = useState(0)
  const [needleAngle, setNeedleAngle] = useState(Math.min(100, Math.max(0, value)) * 1.8)
  const [hovered, setHovered] = useState(false)
  const large = size === 'large'
  const clampedValue = Math.min(100, Math.max(0, value))

  useEffect(() => {
    const node = root.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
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
      setScore(Math.round(clampedValue * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [active, clampedValue])

  useEffect(() => () => cancelAnimationFrame(animationFrame.current), [])

  const steerNeedle = (angle: number) => {
    targetAngle.current = Math.max(0, Math.min(180, angle))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setNeedleAngle(targetAngle.current)
      return
    }
    cancelAnimationFrame(animationFrame.current)
    const animate = () => {
      const difference = targetAngle.current - needleAngleRef.current
      if (Math.abs(difference) < 0.25) {
        needleAngleRef.current = targetAngle.current
        setNeedleAngle(targetAngle.current)
        return
      }
      needleAngleRef.current += difference * 0.16
      setNeedleAngle(needleAngleRef.current)
      animationFrame.current = requestAnimationFrame(animate)
    }
    animationFrame.current = requestAnimationFrame(animate)
  }

  const needleAngleRef = useRef(needleAngle)

  const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = svg.current?.getBoundingClientRect()
    if (!box) return
    const x = ((event.clientX - box.left) / box.width) * viewWidth
    const y = ((event.clientY - box.top) / box.height) * viewHeight
    const angle = Math.atan2(centerY - y, x - centerX) * (180 / Math.PI)
    steerNeedle(angle)
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--gauge-cursor-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`)
    event.currentTarget.style.setProperty('--gauge-cursor-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`)
  }

  const resetNeedle = () => {
    setHovered(false)
    steerNeedle(clampedValue * 1.8)
  }

  const radius = large ? 70 : 54
  const circumference = Math.PI * radius
  const dashOffset = circumference * (1 - (active ? clampedValue : 0) / 100)
  const viewWidth = large ? 180 : 144
  const viewHeight = large ? 112 : 102
  const centerX = viewWidth / 2
  const centerY = large ? 84 : 77
  const width = large ? 'w-full max-w-[280px]' : 'w-full max-w-[190px]'
  const needleRadians = (needleAngle * Math.PI) / 180
  const needleX = centerX + (radius - (large ? 13 : 11)) * Math.cos(needleRadians)
  const needleY = centerY - (radius - (large ? 13 : 11)) * Math.sin(needleRadians)
  const marks = Array.from({ length: 21 }, (_, index) => {
    const angle = Math.PI - (index / 20) * Math.PI
    const inner = radius - (index % 5 === 0 ? 10 : 5)
    return {
      x1: centerX + (radius + 3) * Math.cos(angle),
      y1: centerY - (radius + 3) * Math.sin(angle),
      x2: centerX + inner * Math.cos(angle),
      y2: centerY - inner * Math.sin(angle),
      major: index % 5 === 0,
    }
  })

  return (
    <div
      ref={root}
      tabIndex={0}
      className={`group relative flex min-w-0 flex-col items-center rounded-xl px-2 py-2 outline-none transition duration-300 hover:bg-white/[0.025] focus-visible:ring-2 focus-visible:ring-cyan/70 ${width}`}
      style={{ background: hovered ? 'radial-gradient(160px circle at var(--gauge-cursor-x, 50%) var(--gauge-cursor-y, 50%), oklch(0.8 0.13 210 / 0.09), transparent 76%)' : undefined }}
      aria-label={`${label}: ${value} out of 100. ${explanation}`}
      aria-describedby={`${id}-tooltip`}
      onPointerEnter={(event) => { setHovered(true); trackPointer(event) }}
      onPointerMove={trackPointer}
      onPointerLeave={resetNeedle}
      onPointerDown={(event) => { if (event.pointerType === 'touch') { event.currentTarget.setPointerCapture(event.pointerId); setHovered(true); trackPointer(event) } }}
      onPointerUp={(event) => { if (event.pointerType === 'touch') resetNeedle() }}
      onFocus={() => setHovered(true)}
      onBlur={resetNeedle}
    >
      <svg ref={svg} viewBox={`0 0 ${viewWidth} ${viewHeight}`} className="w-full overflow-visible" role="img" aria-hidden="true">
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
        <path d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${centerX + radius} ${centerY}`} fill="none" stroke="oklch(1 0 0 / 0.09)" strokeWidth={large ? 10 : 8} strokeLinecap="round" />
        {marks.map((mark, index) => <line key={index} x1={mark.x1} y1={mark.y1} x2={mark.x2} y2={mark.y2} stroke={mark.major ? 'oklch(0.8 0.13 210 / 0.7)' : 'oklch(1 0 0 / 0.24)'} strokeWidth={mark.major ? 1.5 : 0.8} />)}
        <path d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${centerX + radius} ${centerY}`} fill="none" stroke={`url(#${id}-gradient)`} strokeWidth={large ? 10 : 8} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={dashOffset} filter={`url(#${id}-glow)`} className="transition-[stroke-dashoffset,filter] duration-1000 ease-out group-hover:brightness-125" />
        <line x1={centerX} y1={centerY} x2={needleX} y2={needleY} stroke="var(--foreground)" strokeWidth={large ? 2 : 1.6} strokeLinecap="round" className="drop-shadow-[0_0_5px_var(--cyan)]" />
        <circle cx={centerX} cy={centerY} r={large ? 5 : 4} fill="var(--primary)" stroke="var(--cyan)" strokeWidth="1.5" className="drop-shadow-[0_0_7px_var(--cyan)]" />
        <text x={centerX - radius} y={centerY + 14} textAnchor="middle" fill="var(--muted-foreground)" fontSize={large ? 9 : 8}>0</text>
        <text x={centerX + radius} y={centerY + 14} textAnchor="middle" fill="var(--muted-foreground)" fontSize={large ? 9 : 8}>100</text>
      </svg>
      <div className={`flex flex-col items-center ${large ? '-mt-8' : '-mt-6'}`}>
        <span className={`font-mono font-semibold tabular-nums tracking-tight ${large ? 'text-4xl md:text-5xl' : 'text-2xl'}`}>
          {score}<span className="ml-0.5 text-sm font-medium text-muted-foreground">/100</span>
        </span>
        <span className={`mt-1 text-center font-medium text-foreground/90 ${large ? 'text-sm' : 'text-xs'}`}>{label}</span>
      </div>
      <span id={`${id}-tooltip`} role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-56 -translate-x-1/2 rounded-lg border border-cyan/20 bg-background/95 p-3 text-left text-xs opacity-0 shadow-[0_0_24px_-10px_var(--cyan)] backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="block font-semibold text-foreground">{label} · {value}/100</span>
        <span className="mt-1 block leading-relaxed text-muted-foreground">{explanation}</span>
      </span>
    </div>
  )
}
