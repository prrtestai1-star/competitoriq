'use client'

import { useEffect, useRef, useState } from 'react'

export function AnimatedCounter({ value, suffix = '', format }: { value: number; suffix?: string; format?: (value: number) => string }) {
  const [display, setDisplay] = useState(0)
  const element = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const node = element.current
    if (!node || started.current) return
    const animate = () => {
      if (started.current) return
      started.current = true
      const duration = 900
      const start = performance.now()
      let frame = 0
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(frame)
    }

    if (typeof IntersectionObserver === 'undefined') {
      animate()
      return
    }

    let cleanupAnimation: (() => void) | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        cleanupAnimation = animate()
        observer.disconnect()
      }
    }, { threshold: 0.2 })
    observer.observe(node)
    return () => {
      observer.disconnect()
      cleanupAnimation?.()
    }
  }, [value])

  return <span ref={element}>{format ? format(display) : display}{suffix}</span>
}
