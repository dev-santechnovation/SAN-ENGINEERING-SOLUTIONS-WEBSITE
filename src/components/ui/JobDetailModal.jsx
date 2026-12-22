import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X, MapPin, Briefcase, Clock, Users, Calendar, ArrowRight, Building2 } from 'lucide-react'
import { ResumeForm } from '../forms'
import { ClientLogo } from './ClientLogo'

/**
 * Responsive job detail & application modal.
 * Candidates open a job card, review full details, and apply inside the modal
 * using the existing pre-filled ResumeForm (preserving /api/resume).
 */
/**
 * @param {{
 *   opening: any | null,
 *   onClose: () => void,
 * }} props
 */
export function JobDetailModal({ opening, onClose }) {
  const reduce = useReducedMotion()
  const [tab, setTab] = useState('details')
  const [lastId, setLastId] = useState(opening?._id ?? null)

  if ((opening?._id ?? null) !== lastId) {
    setLastId(opening?._id ?? null)
    setTab('details')
  }

  useEffect(() => {
    if (!opening) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [opening, onClose])

  return (
    <AnimatePresence>
      {opening && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy/75 backdrop-blur-[2px]"
          />

          {/* Dialog */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[8px] border border-rule bg-white shadow-[0_32px_80px_-24px_rgba(7,22,42,0.6)]"
          >
            {/* Accent rule */}
            <div aria-hidden="true" className="h-1 w-full bg-amber shrink-0" />

            {/* Navy header */}
            <div className="on-navy shrink-0 bg-navy px-6 py-5 text-white sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {opening.client ? (
                      <ClientLogo name={opening.client} variant="badge" />
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-blue px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                        <Building2 className="h-3 w-3" />
                        SAN Engineering Solutions
                      </span>
                    )}
                    {opening.employmentType && (
                      <span className="rounded-[4px] border border-white/25 px-2.5 py-0.5 text-[11px] font-semibold text-white/90">
                        {opening.employmentType}
                      </span>
                    )}
                  </div>
                  <h2 id="job-modal-title" className="mt-3 !text-2xl font-extrabold !text-white sm:!text-[28px]">
                    {opening.title}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-white/80">
                    {opening.field && (
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-4 w-4 text-cyan" />
                        {opening.field}
                      </span>
                    )}
                    {opening.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-cyan" />
                        {opening.location}
                      </span>
                    )}
                    {opening.experience && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-cyan" />
                        {opening.experience}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close job details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border border-white/25 text-white transition hover:border-white hover:bg-white hover:text-navy"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Switcher tabs */}
              <div className="mt-5 flex gap-2 border-t border-white/15 pt-4">
                <button
                  type="button"
                  onClick={() => setTab('details')}
                  className={`rounded-[5px] px-4 py-2 text-[13.5px] font-bold transition ${
                    tab === 'details' ? 'bg-white text-navy' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Job Details
                </button>
                <button
                  type="button"
                  onClick={() => setTab('apply')}
                  className={`rounded-[5px] px-4 py-2 text-[13.5px] font-bold transition ${
                    tab === 'apply' ? 'bg-amber text-white' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Apply Now →
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              <AnimatePresence mode="wait">
                {tab === 'details' ? (
                  <motion.div
                    key="details"
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    {(opening.openings || opening.deadline) && (
                      <div className="flex flex-wrap gap-4 rounded-[6px] border border-rule bg-slate-bg px-4 py-3 text-[13.5px] font-medium text-ink">
                        {opening.openings && (
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-4 w-4 text-blue" />
                            {opening.openings} opening{opening.openings > 1 ? 's' : ''}
                          </span>
                        )}
                        {opening.deadline && (
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-4 w-4 text-blue" />
                            Apply by{' '}
                            {new Date(opening.deadline).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        )}
                      </div>
                    )}

                    {opening.description && (
                      <div>
                        <h3 className="text-base font-bold text-ink">Role Description</h3>
                        <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-steel">
                          {opening.description}
                        </p>
                      </div>
                    )}

                    {!!opening.requirements?.length && (
                      <div>
                        <h3 className="text-base font-bold text-ink">Requirements</h3>
                        <ul className="mt-2.5 space-y-2 text-[14.5px] text-steel">
                          {opening.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-blue" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {!!opening.skills?.length && (
                      <div>
                        <h3 className="text-base font-bold text-ink">Required Skills</h3>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {opening.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-[4px] border border-rule bg-slate-bg px-3 py-1.5 text-[12.5px] font-semibold text-navy"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
                      <p className="text-xs text-steel">
                        Review takes place directly through our recruitment team.
                      </p>
                      <button
                        type="button"
                        onClick={() => setTab('apply')}
                        className="btn inline-flex min-h-[48px] items-center gap-2 rounded-[5px] bg-amber px-6 text-[15px] font-bold text-white transition hover:bg-orange"
                      >
                        Apply for this Job
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="apply"
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                  >
                    <p className="mb-5 rounded-[5px] border-l-4 border-blue bg-slate-bg px-4 py-3 text-sm text-steel">
                      Applying for:{' '}
                      <strong className="text-ink">
                        {opening.title}
                        {opening.client ? ` — ${opening.client}` : ''}
                      </strong>
                    </p>
                    <ResumeForm
                      defaultField={opening.field ?? ''}
                      job={{
                        id: opening._id,
                        title: opening.client ? `${opening.title} (${opening.client})` : opening.title,
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
