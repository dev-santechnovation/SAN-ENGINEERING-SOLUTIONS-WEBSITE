import { useRef } from 'react'
import type { ReactNode } from 'react'
import { useGsap } from '../useGsap'
import { useMotionProfile } from '../MotionProvider'

/**
 * Horizontal storytelling. Full profile: the section pins and vertical scroll drives the track sideways (GSAP).
 * Other profiles: a native, touch-friendly scroll-snap row (no pinning, no scroll hijack).
 */
export function HorizontalShowcase({ children, label, className = '', overlay }: { children: ReactNode; label: string; className?: string; overlay?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const { profile } = useMotionProfile()
  const full = profile === 'full'
  useGsap(root, ({ gsap, full: f }) => {
    if (!f || !track.current || !root.current) return
    const dist = () => Math.max(0, track.current!.scrollWidth - window.innerWidth)
    gsap.to(track.current, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: root.current, pin: true, scrub: 0.6, end: () => `+=${dist()}`, invalidateOnRefresh: true, anticipatePin: 1 },
    })
  })
  return (
    <div ref={root} role="group" aria-label={label} className={`relative ${full ? 'overflow-hidden' : ''} ${className}`}>
      {overlay}
      <div ref={track} className={full ? 'flex w-max' : 'flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8'}>{children}</div>
    </div>
  )
}
