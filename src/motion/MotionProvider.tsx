import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, registerGsap } from './gsap'
import type { MotionProfile } from './tokens'

interface Ctx {
  profile: MotionProfile
  /** True once the client has measured the device (false during SSR / first paint). */
  ready: boolean
}
const MotionCtx = createContext<Ctx>({ profile: 'optimized', ready: false })
export const useMotionProfile = () => useContext(MotionCtx)

let lenisRef: Lenis | null = null
export const getLenis = () => lenisRef

/** Scroll helper that works with or without Lenis. */
export function scrollToTarget(target: number | string | HTMLElement, immediate = false, offset = 0) {
  if (lenisRef) lenisRef.scrollTo(target as never, { immediate, offset, duration: immediate ? 0 : 1.1 })
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
  else {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
    el?.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' })
  }
}

function detect(): MotionProfile {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'reduced'
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const narrow = window.matchMedia('(max-width: 1023px)').matches
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  const cores = navigator.hardwareConcurrency || 4
  const weak = (mem !== undefined && mem < 4) || cores < 4
  return coarse || narrow || weak ? 'optimized' : 'full'
}

/**
 * Chooses one of three motion profiles (full / optimized / reduced), registers GSAP and,
 * only for the full profile, runs Lenis smooth scrolling synchronised with ScrollTrigger.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Ctx>({ profile: 'optimized', ready: false })

  useEffect(() => {
    registerGsap()
    const apply = () => setState({ profile: detect(), ready: true })
    apply()
    const mqs = [
      window.matchMedia('(prefers-reduced-motion: reduce)'),
      window.matchMedia('(max-width: 1023px)'),
    ]
    mqs.forEach((m) => m.addEventListener('change', apply))
    return () => mqs.forEach((m) => m.removeEventListener('change', apply))
  }, [])

  useEffect(() => {
    document.documentElement.dataset.motion = state.profile
    if (state.profile !== 'full') return
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true, anchors: false })
    lenisRef = lenis
    document.documentElement.classList.add('lenis')
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef = null
      document.documentElement.classList.remove('lenis')
    }
  }, [state.profile])

  const value = useMemo(() => state, [state])
  // Pinned sections remember where they start. When the page above them grows or shrinks
  // (a list opened, content arriving late) they have to measure again, or they cover their neighbours.
  useEffect(() => {
    let height = document.body.offsetHeight
    let timer = 0
    const watch = new ResizeObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (document.body.offsetHeight === height) return
        registerGsap()
        ScrollTrigger.refresh()
        height = document.body.offsetHeight
      }, 150)
    })
    watch.observe(document.body)
    return () => {
      window.clearTimeout(timer)
      watch.disconnect()
    }
  }, [])

  return <MotionCtx.Provider value={value}>{children}</MotionCtx.Provider>
}
