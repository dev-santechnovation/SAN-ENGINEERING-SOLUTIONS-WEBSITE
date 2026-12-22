import { useRef } from 'react'
import type { ReactNode } from 'react'
import { useGsap } from '../useGsap'

/**
 * Scroll-scrubbed parallax layer. `speed` is the travel in % of the element height
 * (negative moves against scroll). Full motion profile only; other profiles render static.
 */
export function Parallax({ children, speed = 12, className = '', scale = 1 }: { children: ReactNode; speed?: number; className?: string; scale?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useGsap(ref, ({ gsap, full }) => {
    if (!full || !ref.current) return
    gsap.fromTo(
      ref.current,
      { yPercent: -speed, scale: 1 },
      {
        yPercent: speed,
        scale,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      },
    )
  })
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  )
}
