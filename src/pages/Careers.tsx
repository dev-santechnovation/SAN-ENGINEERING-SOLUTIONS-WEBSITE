import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Plus, Minus, Search, X, MapPin, Briefcase, Clock, ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { JobDetailModal } from '../components/ui/JobDetailModal'
import { ClientLogo } from '../components/ui/ClientLogo'
import { TiltCard } from '../components/ui/TiltCard'
import { careersPage as c, clientHiring } from '../content/forms'
import { technicalDomains, careerFaqs, staffingModels } from '../content/sanData'
import { ResumeForm, ClientHiringForm } from '../components/forms'
import { TextLink } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { useOpenings } from '../lib/useOpenings'
import type { Opening } from '../lib/useOpenings'

export default function Careers() {
  usePageMeta('careers')
  const reduce = useReducedMotion()
  const [params, setParams] = useSearchParams()
  const track: 'internal' | 'client' = params.get('track') === 'client' ? 'client' : 'internal'
  const chooseTrack = (t: 'internal' | 'client') => {
    setParams(t === 'client' ? { track: 'client' } : {}, { replace: true })
    requestAnimationFrame(() => document.getElementById('track-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
  const [selectedField, setSelectedField] = useState('')
  const [openFaq, setOpenFaq] = useState<number>(0)
  const { openings, loading: openingsLoading, error: openingsError, reload: reloadOpenings } = useOpenings()
  const [job, setJob] = useState<Opening | null>(null)
  const [activeOpening, setActiveOpening] = useState<Opening | null>(null)
  const [jobQuery, setJobQuery] = useState('')
  const [deptFilter, setDeptFilter] = useState('')

  const jumpWithField = (fieldName: string, applyingTo: Opening | null = null) => {
    setSelectedField(fieldName)
    setJob(applyingTo)
    document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const [clientFilter, setClientFilter] = useState('')
  const q = jobQuery.trim().toLowerCase()
  const matchesSearch = (o: Opening) => {
    if (deptFilter && (o.field ?? '') !== deptFilter) return false
    if (!q) return true
    return (
      o.title.toLowerCase().includes(q) ||
      (o.field ?? '').toLowerCase().includes(q) ||
      (o.location ?? '').toLowerCase().includes(q) ||
      (o.skills ?? []).some((s) => s.toLowerCase().includes(q))
    )
  }

  const departments = [...new Set(openings.map((o) => o.field).filter(Boolean) as string[])].sort()
  const ownOpenings = openings.filter((o) => !o.client && matchesSearch(o))
  const clientOpenings = openings.filter((o) => o.client && matchesSearch(o))
  const clients = [...new Set(clientOpenings.map((o) => o.client as string))].sort()
  const shownClientOpenings = clientFilter ? clientOpenings.filter((o) => o.client === clientFilter) : clientOpenings

  const renderCard = (o: Opening) => (
    <TiltCard key={o._id} maxTilt={5}>
      <motion.article
        initial={reduce ? false : { opacity: 0, y: 20, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ type: 'spring', stiffness: 250, damping: 23 }}
        onClick={() => setActiveOpening(o)}
        className="group card-lift flex h-full cursor-pointer flex-col rounded-[6px] border border-rule border-t-4 border-t-navy bg-white p-5 transition-colors hover:border-t-blue"
      >
      <div className="flex flex-wrap items-center justify-between gap-2">
        {o.client ? (
          <ClientLogo name={o.client} variant="badge" />
        ) : (
          <span className="inline-flex items-center rounded-[4px] bg-pale px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">
            SAN Direct
          </span>
        )}
        {o.employmentType && (
          <span className="rounded-[4px] border border-rule bg-slate-bg px-2.5 py-1 text-[11px] font-semibold text-steel">
            {o.employmentType}
          </span>
        )}
      </div>

      <h3 className="mt-3.5 text-[20px] font-bold leading-snug text-ink transition-colors group-hover:text-blue">
        <button
          type="button"
          onClick={() => setActiveOpening(o)}
          className="text-left focus-visible:outline-2 focus-visible:outline-blue"
        >
          {o.title}
        </button>
      </h3>

      <dl className="mt-3.5 space-y-1.5 text-[13.5px] text-steel">
        {o.field && (
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 shrink-0 text-blue" />
            <dd className="truncate">{o.field}</dd>
          </div>
        )}
        {o.location && (
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-blue" />
            <dd className="truncate">{o.location}</dd>
          </div>
        )}
        {o.experience && (
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-blue" />
            <dd>{o.experience}</dd>
          </div>
        )}
      </dl>

      {!!o.skills?.length && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {o.skills.slice(0, 3).map((k) => (
            <span
              key={k}
              className="rounded-[4px] border border-rule bg-slate-bg px-2 py-0.5 text-[11.5px] font-semibold text-ink"
            >
              {k}
            </span>
          ))}
          {o.skills.length > 3 && (
            <span className="rounded-[4px] px-1.5 py-0.5 text-[11.5px] font-semibold text-steel">
              +{o.skills.length - 3} more
            </span>
          )}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-rule pt-4">
        <span className="text-[12px] font-medium text-steel">
          {o.openings ? `${o.openings} opening${o.openings > 1 ? 's' : ''}` : 'Open role'}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setActiveOpening(o)
          }}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[5px] bg-blue px-4 text-[13.5px] font-bold text-white transition hover:bg-navy"
        >
          View &amp; Apply
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
      </motion.article>
    </TiltCard>
  )

  return (
    <>
      <PageHero
        crumb={track === 'client' ? 'Employers' : 'Careers'}
        eyebrow={track === 'client' ? 'Careers — Employers' : 'Careers — Job Seekers'}
        title={track === 'client' ? 'Hire vetted engineering & technology talent' : 'Build your career across engineering & technology'}
        text={c.text}
        image={c.image.src}
        alt={c.image.alt}
      >
        <button
          type="button"
          onClick={() => chooseTrack('internal')}
          className={`btn inline-flex min-h-[48px] items-center justify-center rounded-[6px] px-6 text-[15px] font-semibold transition ${
            track === 'internal' ? 'bg-blue text-white hover:bg-[#0e4e82]' : 'border border-white/40 text-white hover:bg-white hover:text-navy'
          }`}
        >
          Job Seekers <span aria-hidden="true" className="btn-arrow ml-2.5">→</span>
        </button>
        <button
          type="button"
          onClick={() => chooseTrack('client')}
          className={`btn inline-flex min-h-[48px] items-center justify-center rounded-[6px] px-6 text-[15px] font-semibold transition ${
            track === 'client' ? 'bg-blue text-white hover:bg-[#0e4e82]' : 'border border-white/40 text-white hover:bg-white hover:text-navy'
          }`}
        >
          Employers <span aria-hidden="true" className="btn-arrow ml-2.5">→</span>
        </button>
      </PageHero>

      <div id="track-content" className="scroll-mt-24" />
      {track === 'internal' ? (
        <>
          <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
            <div className="wrap">
              {openings.length > 0 ? (
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <SectionHeading eyebrow="Open Roles" title={c.openingsHeading} />
                    <TextLink to="/training-services">Freshers: explore training</TextLink>
                  </div>

                  {/* Job search & department filter */}
                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="relative flex-1 max-w-md">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
                      <input
                        type="search"
                        value={jobQuery}
                        onChange={(e) => setJobQuery(e.target.value)}
                        placeholder="Search roles, skills, or location…"
                        aria-label="Search job openings"
                        className="min-h-[44px] w-full rounded-[8px] border border-rule bg-slate-bg pl-10 pr-10 text-sm text-ink placeholder:text-steel/70 focus:border-blue focus:bg-white focus:outline-none"
                      />
                      {jobQuery && (
                        <button
                          type="button"
                          onClick={() => setJobQuery('')}
                          aria-label="Clear search"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-steel hover:text-ink"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    {departments.length > 1 && (
                      <div className="flex flex-wrap gap-2">
                        {['', ...departments].map((dept) => (
                          <button
                            key={dept || 'all'}
                            type="button"
                            onClick={() => setDeptFilter(dept)}
                            className={`rounded-[6px] border px-3 py-2 text-xs font-semibold transition ${
                              deptFilter === dept ? 'border-blue bg-blue text-white' : 'border-rule bg-white text-steel hover:border-blue'
                            }`}
                          >
                            {dept || 'All departments'}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {ownOpenings.length === 0 && clientOpenings.length === 0 ? (
                    <p className="mt-8 rounded-[6px] border border-rule bg-slate-bg p-6 text-sm text-steel">
                      No openings match your current filter. Clear your search or submit your resume below for upcoming roles.
                    </p>
                  ) : (
                    <>
                      {ownOpenings.length > 0 && (
                        <>
                          <p className="eyebrow mt-8">SAN Engineering Solutions</p>
                          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {ownOpenings.map(renderCard)}
                          </div>
                        </>
                      )}
                      {clientOpenings.length > 0 && (
                        <>
                          <p className="eyebrow mt-10">Client openings</p>
                          <p className="mt-2 text-sm text-steel">Roles SAN is hiring for on behalf of client companies. Click any card to view full details and apply.</p>
                          {clients.length > 1 && (
                            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by client">
                              {['', ...clients].map((cl) => (
                                <button
                                  key={cl || 'all'}
                                  type="button"
                                  aria-pressed={clientFilter === cl}
                                  onClick={() => setClientFilter(cl)}
                                  className={`min-h-[36px] rounded-[5px] border px-3.5 text-xs font-bold transition ${clientFilter === cl ? 'border-blue bg-blue text-white' : 'border-rule bg-white text-ink hover:border-blue'}`}
                                >
                                  {cl || 'All clients'}
                                </button>
                              ))}
                            </div>
                          )}
                          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {shownClientOpenings.map(renderCard)}
                          </div>
                        </>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <div className="rounded-r-[10px] border-l-4 border-blue bg-slate-bg p-5 sm:flex sm:items-center sm:justify-between sm:gap-8">
                  <div className="max-w-2xl">
                    <h2 className="!text-xl font-bold text-ink">{c.openingsHeading}</h2>
                    {openingsLoading ? (
                      <p className="mt-2 text-sm text-steel" role="status">Loading current openings…</p>
                    ) : openingsError ? (
                      <p className="mt-2 text-sm text-steel" role="alert">
                        We could not load the openings right now.{' '}
                        <button type="button" onClick={reloadOpenings} className="font-semibold text-blue underline hover:text-navy">
                          Try again
                        </button>
                        . You can still submit your resume below.
                      </p>
                    ) : (
                      <p className="mt-2 text-sm text-steel">{c.empty}</p>
                    )}
                  </div>
                  <div className="mt-4 shrink-0 sm:mt-0">
                    <TextLink to="/training-services">Freshers: explore training</TextLink>
                  </div>
                </div>
              )}

              <p className="eyebrow mt-14">Departments &amp; Domains</p>
              <h2 className="mt-2">Select a domain to pre-fill your application</h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {technicalDomains.map((d, i) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => jumpWithField(d.name === 'IT Infrastructure' ? 'IT and networking' : d.name === 'Information Technology' ? 'IT and networking' : d.name)}
                    className="flex flex-col rounded-[6px] border border-rule bg-slate-bg p-5 text-left transition hover:border-blue hover:bg-white"
                  >
                    <span className="font-mono text-xs font-semibold text-blue">0{i + 1}</span>
                    <span className="mt-2 text-lg font-bold text-ink">{d.name}</span>
                    <span className="mt-1.5 flex-1 text-xs leading-relaxed text-steel">{d.skills.slice(0, 4).join(' · ')}</span>
                    <span className="mt-4 text-xs font-semibold text-blue">Apply in this domain →</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section id="resume" className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
            <div className="wrap grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionHeading
                  eyebrow="Application"
                  title={c.formHeading}
                  text="Share your contact details, experience level (Fresher to Above 5 years), and updated PDF or DOCX resume."
                />
                <ol className="mt-8 space-y-3 border-t border-rule pt-6 text-sm text-steel">
                  <li><strong className="text-ink">01.</strong> Profile screening by recruitment team</li>
                  <li><strong className="text-ink">02.</strong> TA Lead evaluation &amp; alignment</li>
                  <li><strong className="text-ink">03.</strong> Technical SME assessment</li>
                  <li><strong className="text-ink">04.</strong> Client interview &amp; onboarding</li>
                </ol>
              </div>
              <div className="rounded-[6px] border border-rule bg-white p-6 shadow-[0_12px_28px_-20px_rgba(7,25,51,0.22)] sm:p-10 lg:col-span-8">
                {job && (
                  <p className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-r-[8px] border-l-4 border-blue bg-slate-bg p-4 text-sm font-semibold text-navy">
                    <span>Applying for: {job.title}{job.client ? ` · ${job.client}` : ''}</span>
                    <button type="button" onClick={() => setJob(null)} className="text-xs font-semibold text-steel underline hover:text-blue">
                      Clear
                    </button>
                  </p>
                )}
                <ResumeForm defaultField={selectedField} job={job ? { id: job._id, title: job.client ? `${job.title} (${job.client})` : job.title } : null} />
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
            <div className="wrap">
              <SectionHeading
                eyebrow="Employer Engagement"
                title="Hiring models built around your project"
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {staffingModels.map((m, i) => (
                  <div key={m.id} className="rounded-[6px] border border-rule bg-slate-bg p-5">
                    <span className="font-mono text-xs font-semibold text-blue">0{i + 1}</span>
                    <p className="mt-2 text-lg font-bold text-ink">{m.name}</p>
                    <p className="mt-1.5 text-sm text-steel">{m.subtitle}</p>
                    <p className="mt-3 text-xs font-semibold text-blue">Best for: {m.bestFor}</p>
                  </div>
                ))}
                <a href="#client-hiring" className="flex flex-col justify-center rounded-[6px] border border-blue/25 bg-pale p-6 transition hover:border-blue">
                  <p className="text-lg font-bold text-ink">Not sure which model fits?</p>
                  <p className="mt-1.5 text-sm text-steel">Share your requirement and we will recommend one.</p>
                  <span className="mt-3 text-sm font-semibold text-blue">Share a requirement →</span>
                </a>
              </div>
            </div>
          </section>

          <section id="client-hiring" className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
            <div className="wrap grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionHeading
                  eyebrow="Requirement"
                  title={clientHiring.heading}
                  text={clientHiring.text}
                />
                <ol className="mt-8 space-y-3 border-t border-rule pt-6 text-sm text-steel">
                  <li><strong className="text-ink">01.</strong> Requirement review and role scoping</li>
                  <li><strong className="text-ink">02.</strong> Sourcing and technical screening</li>
                  <li><strong className="text-ink">03.</strong> Shortlist shared with your team</li>
                  <li><strong className="text-ink">04.</strong> Interviews, offer and onboarding support</li>
                </ol>
                <p className="mt-6 text-xs text-steel">
                  Prefer to talk first? <Link to="/contact-us" className="font-semibold text-blue underline hover:text-blue">Contact our team</Link>
                </p>
              </div>
              <div className="rounded-[6px] border border-rule bg-white p-6 shadow-[0_12px_28px_-20px_rgba(7,25,51,0.22)] sm:p-10 lg:col-span-8">
                <ClientHiringForm />
              </div>
            </div>
          </section>
        </>
      )}

      <section className="bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <div className="max-w-3xl">
            <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
            <div className="mt-8 divide-y divide-rule border-y border-rule">
              {careerFaqs.map((item, i) => {
                const open = openFaq === i
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15.5px] font-semibold text-ink transition-colors hover:text-blue"
                    >
                      <span>{i + 1}. {item.q}</span>
                      {open ? (
                        <Minus className="h-4 w-4 shrink-0 text-blue" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-steel" />
                      )}
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={reduce ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reduce ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-sm leading-relaxed text-steel">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <JobDetailModal opening={activeOpening} onClose={() => setActiveOpening(null)} />
    </>
  )
}
