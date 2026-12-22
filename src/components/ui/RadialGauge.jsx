import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

/**
 * Animated radial SVG progress ring gauge counting smoothly into view.
 */
/**
 * @param {{
 *   value: number,
 *   max?: number,
 *   suffix?: string,
 *   label?: string,
 *   size?: number,
 *   dark?: boolean,
 * }} props
 */
export function RadialGauge({ value, max = 100, suffix = '', label = '', size = 108, dark = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : 0)

  const ratio = Math.min(1, value / max)
  const r = 42
  const circ = 2 * Math.PI * r

  useEffect(() => {
    if (!inView || reduce) return
    let raf = 0
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 1100)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(value * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, value])

  return (
    <div ref={ref} className="inline-flex flex-col items-center text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={dark ? 'rgba(255,255,255,0.16)' : '#d3dde8'}
            strokeWidth="7"
          />
          <motion.circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#e87722"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={reduce ? { strokeDashoffset: circ * (1 - ratio) } : { strokeDashoffset: circ }}
            animate={inView ? { strokeDashoffset: circ * (1 - ratio) } : undefined}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span
          className={`num absolute inset-0 flex items-center justify-center font-display text-2xl font-extrabold ${
            dark ? 'text-white' : 'text-navy'
          }`}
        >
          {reduce ? value : display}
          {suffix}
        </span>
      </div>
      {label && (
        <span className={`mt-2 text-[11.5px] font-bold uppercase tracking-wider ${dark ? 'text-cyan' : 'text-blue'}`}>
          {label}
        </span>
      )}
    </div>
  )
}
