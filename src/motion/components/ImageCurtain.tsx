import { useRef } from 'react'
import { useGsap } from '../useGsap'

interface Props {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  /** Direction the curtain opens from. */
  from?: 'left' | 'right' | 'bottom' | 'top'
  priority?: boolean
  /** Extra scroll-scrubbed zoom after the reveal. */
  zoom?: boolean
  children?: React.ReactNode
}

const CLIP: Record<string, [string, string]> = {
  left: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
  right: ['inset(0 0 0 100%)', 'inset(0 0 0 0%)'],
  bottom: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'],
  top: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'],
}

/** Image revealed through a clip-path curtain with counter-scaling, optional scrubbed zoom. */
export function ImageCurtain({ src, alt, className = '', imgClassName = '', from = 'left', priority, zoom, children }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  useGsap(box, ({ gsap, reduced, full }) => {
    if (reduced || !box.current || !img.current) return
    const [a, b] = CLIP[from]
    gsap.timeline({ scrollTrigger: { trigger: box.current, start: 'top 85%', once: true } })
      .fromTo(box.current, { clipPath: a }, { clipPath: b, duration: 1.15, ease: 'expo.inOut' })
      .fromTo(img.current, { scale: 1.3 }, { scale: 1, duration: 1.5, ease: 'expo.out' }, 0)
    if (zoom && full) {
      gsap.fromTo(img.current, { scale: 1 }, { scale: 1.12, ease: 'none', scrollTrigger: { trigger: box.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }
  })
  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      <img ref={img} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" className={`h-full w-full object-cover ${imgClassName}`} />
      {children}
    </div>
  )
}
