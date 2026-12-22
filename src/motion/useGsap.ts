import { useEffect } from 'react'
import type { RefObject } from 'react'
import { gsap, ScrollTrigger, registerGsap } from './gsap'
import { useMotionProfile } from './MotionProvider'
import type { MotionProfile } from './tokens'

export interface GsapArgs {
  gsap: typeof gsap
  ScrollTrigger: typeof ScrollTrigger
  profile: MotionProfile
  /** True for the full profile (desktop, capable device). */
  full: boolean
  reduced: boolean
}

/**
 * Scoped GSAP effect. Everything created inside `setup` is reverted automatically on unmount,
 * profile change or dependency change (gsap.context), so route changes never leak tweens/triggers.
 * `setup` may return a cleanup function for listeners.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (a: GsapArgs) => void | (() => void),
  deps: unknown[] = [],
) {
  const { profile, ready } = useMotionProfile()
  useEffect(() => {
    if (!ready || !scope.current) return
    registerGsap()
    let extra: void | (() => void)
    const ctx = gsap.context(() => {
      extra = setup({ gsap, ScrollTrigger, profile, full: profile === 'full', reduced: profile === 'reduced' })
    }, scope.current)
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(raf)
      if (typeof extra === 'function') extra()
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, profile, ...deps])
}
