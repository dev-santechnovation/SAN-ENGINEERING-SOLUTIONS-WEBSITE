import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X, ArrowRight, CheckCircle2 } from 'lucide-react'

/**
 * Interactive Quick-View popup modal for any of the 13 industries.
 */
/**
 * @param {{
 *   industry: any | null,
 *   onClose: () => void,
 * }} props
 */
export function IndustryQuickModal({ industry, onClose }) {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!industry) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [industry, onClose])

  return (
    <AnimatePresence>
      {industry && (
        <div
          className="fixed inset-0 z-[105] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ind-modal-title"
        >
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy/75 backdrop-blur-[2px]"
          />

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.93, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 320, damping: 27 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[8px] border border-rule bg-white shadow-[0_32px_80px_-24px_rgba(7,22,42,0.58)]"
          >
            <div aria-hidden="true" className="h-1 w-full bg-amber shrink-0" />

            <div className="relative h-52 w-full shrink-0 overflow-hidden bg-navy sm:h-60">
              <img
                src={`/images/${industry.image}`}
                alt={`${industry.name} engineering`}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close industry details"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-[5px] border border-white/35 bg-navy/60 text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-cyan">
                  Sector Quick View
                </p>
                <h2 id="ind-modal-title" className="mt-1 !text-2xl font-extrabold !text-white sm:!text-3xl">
                  {industry.name}
                </h2>
              </div>
            </div>

            <div className="overflow-y-auto p-6 sm:p-7">
              <p className="text-[15.5px] leading-relaxed text-steel">{industry.summary}</p>

              <div className="mt-5 rounded-[6px] border border-rule bg-slate-bg p-4">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-blue">
                  Core Engineering Capabilities
                </p>
                <p className="mt-1.5 text-[14.5px] font-semibold text-ink">
                  {industry.capabilities}
                </p>
              </div>

              <div className="mt-5">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-steel">
                  Specialized Skill Sets &amp; Hiring Scope
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {industry.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 rounded-[4px] border border-rule bg-white px-3 py-2 text-[13.5px] font-medium text-ink"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-rule pt-5">
                <Link
                  to={industry.slug === 'heavy-engineering' ? '/heavy-machinery' : `/industries#${industry.slug}`}
                  onClick={onClose}
                  className="btn inline-flex min-h-[46px] items-center gap-2 rounded-[5px] bg-blue px-5 text-[14.5px] font-bold text-white transition hover:bg-navy"
                >
                  Open Full Section
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact-us?type=engineering"
                  onClick={onClose}
                  className="btn inline-flex min-h-[46px] items-center rounded-[5px] border border-navy/30 px-5 text-[14.5px] font-bold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
