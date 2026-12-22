import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const SEEN_KEY = 'san_preloader_seen_v1'

/**
 * Fast, non-blocking first-visit brand preloader (skipped on internal route
 * navigation and for `prefers-reduced-motion` users).
 */
export function Preloader() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (reduce || typeof window === 'undefined') return
    try {
      if (window.sessionStorage.getItem(SEEN_KEY)) return
      window.sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      return
    }
    const start = window.setTimeout(() => setShow(true), 0)
    const end = window.setTimeout(() => setShow(false), 760)
    return () => {
      window.clearTimeout(start)
      window.clearTimeout(end)
    }
  }, [reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-navy text-white"
        >
          <div className="blueprint-overlay absolute inset-0 opacity-30" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative overflow-hidden rounded-[6px] bg-white px-6 py-3.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)]">
              <img
                src="/san-logo.png"
                alt="SAN Engineering Solutions"
                width={3122}
                height={1280}
                className="h-12 w-auto sm:h-14"
              />
              <span
                aria-hidden="true"
                className="scan-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cyan/35 to-transparent"
              />
            </div>

            <div className="mt-6 h-[3px] w-48 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-amber"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-cyan">
              Precision Engineering
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
