import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useMotionProfile } from '../../motion/MotionProvider'
import { SplitReveal } from '../../motion/components/SplitReveal'
import { ModelFallback } from './ModelFallback'

const EngineeringModel = lazy(() => import('./EngineeringModel'))

/** 05 — Interactive 3D engineering demonstration. Three.js is loaded only when the section nears the viewport. */
export function ModelSection() {
  const { profile } = useMotionProfile()
  const ref = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  const [forced, setForced] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), { rootMargin: '500px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const interactive = profile === 'full' || forced
  return (
    <section ref={ref} id="model" className="on-navy relative isolate overflow-hidden bg-midnight py-20 text-white lg:py-28" aria-label="Interactive engineering model">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mono-label flex items-center gap-3 text-cyan">Engineering in 3D</p>
            <SplitReveal as="h2" className="display-lg mt-5 !text-white">Take the assembly apart. See how it works.</SplitReveal>
          </div>
          <p className="text-white/80 lg:col-span-5">A sample gearbox made for this page to show how we design parts that fit and work together. Drag to turn it, pull it apart, see the outline view and select any part.</p>
        </div>
        <div className="mt-10 border border-white/15">
          {interactive && near ? (
            <Suspense fallback={<div className="grid h-[460px] place-items-center bg-navy text-cyan sm:h-[560px]"><span className="mono-label animate-pulse">Loading 3D model…</span></div>}>
              <EngineeringModel />
            </Suspense>
          ) : (
            <ModelFallback
              reason={profile === 'reduced' ? 'Animation is off because your device is set to reduce motion.' : profile === 'optimized' ? 'To save battery and data on this device, the 3D model loads only when you ask.' : undefined}
              onLoad={() => setForced(true)}
            />
          )}
        </div>
      </div>
    </section>
  )
}
