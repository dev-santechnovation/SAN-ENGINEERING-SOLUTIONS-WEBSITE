import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ElementType, ReactNode } from 'react'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** True once the element has entered the viewport (one-shot). */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen] as const
}

interface RevealProps {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
  variant?: 'up' | 'left' | 'fade' | 'wipe'
}

/** Fades and slides content in when scrolled into view. */
export function Reveal({ children, as: Tag = 'div', delay = 0, className = '', variant = 'up' }: RevealProps) {
  const [ref, seen] = useInView<HTMLElement>(0.12)
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} ${seen ? 'in' : ''} ${className}`}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}

/** Marks a group so its .reveal-child elements animate in sequence. */
export function Stagger({ children, className = '', step = 90 }: { children: ReactNode; className?: string; step?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.1)
  return (
    <div ref={ref} className={`stagger ${seen ? 'in' : ''} ${className}`} style={{ '--step': `${step}ms` } as CSSProperties}>
      {children}
    </div>
  )
}

/** Headline whose lines rise one after another. */
export function RiseLines({ lines, className = '' }: { lines: string[]; className?: string }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={l} className="rise-mask">
          <span className="rise-line" style={{ '--d': `${120 + i * 110}ms` } as CSSProperties}>
            {l}
            {i < lines.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </span>
  )
}

export function CountUp({ to, duration = 1600, className = '' }: { to: number; duration?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4)
  const [n, setN] = useState(to)
  useEffect(() => {
    if (!seen || prefersReducedMotion()) return
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    setN(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to, duration])
  return (
    <span ref={ref} className={className}>
      {n}
    </span>
  )
}

/** Thin San Blue bar showing scroll position. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const h = document.documentElement.scrollHeight - window.innerHeight
      const p = h > 0 ? window.scrollY / h : 0
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return <div ref={bar} aria-hidden="true" className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left scale-x-0 bg-blue" />
}
