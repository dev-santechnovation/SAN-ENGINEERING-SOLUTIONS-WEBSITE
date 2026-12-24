import { useEffect, useRef } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollProgress } from './motion'
import { SiteBackdrop } from './ui/SiteBackdrop'
import { CursorFx } from './ui/CursorFx'
import { scrollToTarget } from '../motion/MotionProvider'
import { ScrollTrigger } from '../motion/gsap'

/**
 * Route-aware transition: the outgoing page slides/fades out under a navy blueprint curtain that
 * wipes across, the scroll position resets while covered, then the new page rises in.
 * Non-blocking (pointer-events none) and ~0.75s end to end; reduced motion gets a plain fade.
 */
export function Layout() {
  const { pathname, hash } = useLocation()
  const outlet = useOutlet()
  const reduce = useReducedMotion()
  const first = useRef(true)
  const hashRef = useRef(hash)
  hashRef.current = hash

  useEffect(() => {
    first.current = false
  }, [])

  // Hash links within the same page (and direct loads with a hash)
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => {
      const el = document.getElementById(hash.slice(1))
      if (el) scrollToTarget(el, false, -88)
    }, 450)
    return () => clearTimeout(t)
  }, [pathname, hash])

  const afterExit = () => {
    if (!hashRef.current) scrollToTarget(0, true)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  return (
    <>
      <SiteBackdrop />
      <CursorFx />
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[90] focus:bg-white focus:p-3"
      >
        Skip to content
      </a>
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={afterExit}>
        <motion.main
          id="main"
          key={pathname}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : 0.12 } }}
          exit={reduce ? { opacity: 0, transition: { duration: 0.15 } } : { opacity: 0, y: -24, transition: { duration: 0.28, ease: [0.76, 0, 0.24, 1] } }}
          className="relative z-10"
        >
          {outlet}
        </motion.main>
      </AnimatePresence>
      {!reduce && !first.current && <RouteCurtain key={pathname} />}
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  )
}

function RouteCurtain() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] bg-navy"
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      animate={{ clipPath: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)', 'inset(0 0 100% 0)'] }}
      transition={{ duration: 0.85, times: [0, 0.42, 1], ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="tech-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan to-transparent" />
    </motion.div>
  )
}

