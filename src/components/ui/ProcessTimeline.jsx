import { useState } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'

/** Sharp architectural horizontal/grid process timeline. */
/**
 * @typedef {{
 *   label?: string,
 *   phase?: string,
 *   title: string,
 *   summary?: string,
 *   text?: string,
 *   items?: readonly string[],
 * }} ProcessStep
 */
/**
 * @param {{
 *   steps: readonly (string | ProcessStep)[],
 *   dark?: boolean,
 *   interactive?: boolean,
 *   columns?: number,
 * }} props
 */
export function ProcessTimeline({
  steps = [],
  dark = false,
  interactive = true,
  columns = 0,
}) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)

  const normalized = steps.map((s, i) =>
    typeof s === 'string'
      ? { label: `Step ${String(i + 1).padStart(2, '0')}`, title: s, summary: '', items: [] }
      : {
          label: s.label ?? s.phase ?? `Step ${String(i + 1).padStart(2, '0')}`,
          title: s.title,
          summary: s.summary ?? s.text ?? '',
          items: s.items ?? [],
        },
  )

  const hasRichDetails = normalized.some((s) => s.summary || s.items.length > 0)
  const current = normalized[active] ?? normalized[0]
  const colClass =
    columns === 4
      ? 'lg:grid-cols-4'
      : columns === 3
        ? 'lg:grid-cols-3'
        : normalized.length >= 6
          ? 'lg:grid-cols-7'
          : normalized.length === 4
            ? 'lg:grid-cols-4'
            : 'lg:grid-cols-3'

  return (
    <div className="relative">
      <ol className={`relative grid gap-4 sm:grid-cols-2 ${colClass}`}>
        {normalized.map((step, i) => {
          const isSelected = interactive && hasRichDetails && active === i
          const num = String(i + 1).padStart(2, '0')

          const inner = (
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-3">
                <span
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border font-mono text-xs font-bold transition-colors duration-200 ${
                    isSelected
                      ? 'border-amber bg-amber text-white'
                      : dark
                        ? 'border-cyan bg-midnight text-cyan'
                        : 'border-blue bg-blue text-white group-hover:border-amber group-hover:bg-amber'
                  }`}
                >
                  {num}
                </span>
                <span
                  className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
                    dark ? 'text-cyan' : 'text-steel'
                  }`}
                >
                  {step.label}
                </span>
                {i < normalized.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`-mr-4 hidden h-[2px] min-w-4 flex-1 lg:block ${dark ? 'bg-white/25' : 'bg-blue/60'}`}
                  />
                )}
              </div>

              <div
                className={`mt-3 flex-1 rounded-[5px] border p-4 transition-colors duration-200 ${
                  isSelected
                    ? dark
                      ? 'border-amber bg-white/10'
                      : 'border-blue bg-white shadow-[0_10px_24px_-18px_rgba(11,31,58,0.3)]'
                    : dark
                      ? 'border-white/15 bg-white/[0.04] group-hover:border-cyan'
                      : 'border-rule bg-white group-hover:border-blue'
                }`}
              >
                <p className={`text-[15px] font-bold leading-snug ${dark ? 'text-white' : 'text-ink'}`}>
                  {step.title}
                </p>
                {!hasRichDetails && step.summary && (
                  <p className={`mt-1.5 text-[13px] leading-relaxed ${dark ? 'text-white/75' : 'text-steel'}`}>
                    {step.summary}
                  </p>
                )}
              </div>
            </div>
          )

          return (
            <motion.li
              key={`${step.label}-${step.title}`}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.42, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              {interactive && hasRichDetails ? (
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={isSelected}
                  className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-blue"
                >
                  {inner}
                </button>
              ) : (
                inner
              )}
            </motion.li>
          )
        })}
      </ol>

      {interactive && hasRichDetails && current && (
        <div
          className={`mt-5 rounded-[6px] border ${
            dark ? 'border-white/15 bg-white/[0.06]' : 'border-rule border-t-4 border-t-blue bg-white'
          } p-6 sm:p-7`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className={`font-mono text-xs font-bold uppercase tracking-wider ${dark ? 'text-amber' : 'text-amber'}`}>
                {current.label}
              </p>
              <h3 className={`mt-1 text-2xl font-bold ${dark ? '!text-white' : 'text-ink'}`}>
                {current.title}
              </h3>
              {current.summary && (
                <p className={`mt-2.5 max-w-3xl text-[15.5px] leading-relaxed ${dark ? 'text-white/82' : 'text-steel'}`}>
                  {current.summary}
                </p>
              )}
              {current.items.length > 0 && (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {current.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 rounded-[4px] border px-4 py-3 text-[14.5px] font-medium ${
                        dark
                          ? 'border-white/15 bg-midnight/60 text-white/90'
                          : 'border-rule bg-slate-bg text-ink'
                      }`}
                    >
                      <span className={`mt-2 h-1.5 w-1.5 shrink-0 ${dark ? 'bg-cyan' : 'bg-blue'}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
