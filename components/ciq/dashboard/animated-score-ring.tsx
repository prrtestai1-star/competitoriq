'use client'

import { useEffect, useRef, useState } from 'react'
import { ScoreRing } from '../primitives'

export function AnimatedScoreRing({ value, size, stroke, label }: { value: number; size: number; stroke?: number; label: string }) {
  const element = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const node = element.current
    if (!node || started) return
    if (typeof IntersectionObserver === 'undefined') {
      setStarted(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true)
        observer.disconnect()
      }
    }, { threshold: 0.2 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [started])

  return <div ref={element}><ScoreRing value={value} progress={started ? value : 0} size={size} stroke={stroke} label={label} /></div>
}
