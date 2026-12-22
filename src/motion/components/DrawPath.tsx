import { useRef } from 'react'
import { useGsap } from '../useGsap'

interface Props {
  d: string
  viewBox: string
  className?: string
  stroke?: string
  strokeWidth?: number
  /** `scrub` ties drawing to scroll, `enter` plays once when visible. */
  mode?: 'scrub' | 'enter'
  children?: React.ReactNode
}

/** SVG path drawn with stroke-dashoffset, scroll-scrubbed or played on entry. Fully drawn without motion. */
export function DrawPath({ d, viewBox, className = '', stroke = 'currentColor', strokeWidth = 1.5, mode = 'scrub', children }: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  useGsap(wrap, ({ gsap, reduced }) => {
    const p = path.current
    if (!p || reduced) return
    const len = p.getTotalLength()
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
    gsap.to(p, {
      strokeDashoffset: 0,
      ease: mode === 'scrub' ? 'none' : 'power2.inOut',
      duration: 1.6,
      scrollTrigger:
        mode === 'scrub'
          ? { trigger: wrap.current, start: 'top 80%', end: 'bottom 40%', scrub: true }
          : { trigger: wrap.current, start: 'top 85%', once: true },
    })
  })
  return (
    <div ref={wrap} className={className}>
      <svg viewBox={viewBox} fill="none" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <path ref={path} d={d} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {children}
      </svg>
    </div>
  )
}
