import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ClientLogo } from './ClientLogo'

/**
 * Interactive keyboard-accessible partnership milestone timeline
 * with animated progress bar, year nodes, and client logo badges.
 */
/**
 * @param {{
 *   milestones: readonly {
 *     year: string,
 *     title: string,
 *     clients: readonly string[],
 *     note: string,
 *   }[],
 * }} props
 */
export function CompanyTimeline({ milestones = [] }) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const current = milestones[active] ?? milestones[0]
  const progressPct = milestones.length > 1 ? (active / (milestones.length - 1)) * 100 : 100

  function onKey(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActive((i) => (i + 1) % milestones.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActive((i) => (i - 1 + milestones.length) % milestones.length)
    }
  }

  if (!current) return null

  return (
    <div onKeyDown={onKey}>
      {/* Horizontal year selector rail (desktop & scrollable mobile) */}
      <div className="relative py-4" role="tablist" aria-label="Partnership milestones timeline">
        <div aria-hidden="true" className="absolute left-4 right-4 top-1/2 h-[3px] -translate-y-1/2 bg-rule" />
        <motion.div
          aria-hidden="true"
          className="absolute left-4 top-1/2 h-[3px] -translate-y-1/2 bg-blue"
          initial={false}
          animate={{ width: `calc(${progressPct}% - 16px)` }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        />

        <div className="relative z-10 flex items-center justify-between gap-2 overflow-x-auto pb-1">
          {milestones.map((m, idx) => {
            const on = idx === active
            const reached = idx <= active
            return (
              <button
                key={m.year}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(idx)}
                className="group flex shrink-0 flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-electric"
              >
                <span
                  className={`flex h-12 min-w-[68px] items-center justify-center rounded-[5px] border-2 px-3 font-mono text-sm font-extrabold transition-all duration-200 ${
                    on
                      ? 'scale-105 border-amber bg-amber text-white shadow-[0_10px_24px_-10px_rgba(255,150,27,0.75)]'
                      : reached
                        ? 'border-blue bg-blue text-white'
                        : 'border-rule bg-white text-ink group-hover:border-blue'
                  }`}
                >
                  {m.year}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Active milestone detail card */}
      <div className="mt-4 overflow-hidden rounded-[6px] border border-rule border-t-4 border-t-blue bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.year}
            initial={reduce ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 p-6 sm:p-7 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-amber">
                Milestone {current.year}
              </p>
              <h3 className="mt-1.5 text-[24px] font-bold text-ink">{current.title}</h3>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-steel">{current.note}</p>
            </div>
            <div className="lg:col-span-5">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-steel">
                Key Partnerships
              </p>
              <div className="flex flex-wrap gap-2">
                {current.clients.map((cl) => (
                  <ClientLogo key={cl} name={cl} variant="badge" />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
