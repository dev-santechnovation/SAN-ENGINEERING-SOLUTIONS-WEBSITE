import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { IndustryExplorer } from '../components/v2/IndustryExplorer'
import { CTABand } from '../components/ui/CTABand'
import { allIndustries } from '../content/sanData'
import { primaryCta } from '../content/site'
import { usePageMeta } from '../components/usePageMeta'

const FILTERS = [
  { id: 'all', label: 'All Sectors (13)' },
  { id: 'mobility', label: 'Mobility & Aero' },
  { id: 'heavy-energy', label: 'Heavy, Energy & Defence' },
  { id: 'tech-infra', label: 'IT, Civil & Embedded' },
] as const

export default function Industries() {
  usePageMeta('industries')
  const reduce = useReducedMotion()
  const { hash } = useLocation()
  const activeSlug = hash ? hash.slice(1) : ''
  const [group, setGroup] = useState<'all' | 'mobility' | 'heavy-energy' | 'tech-infra'>('all')
  const [query, setQuery] = useState('')
  const [lastHash, setLastHash] = useState(activeSlug)
  if (activeSlug !== lastHash) {
    setLastHash(activeSlug)
    if (activeSlug) {
      setGroup('all')
      setQuery('')
    }
  }

  const q = query.trim().toLowerCase()
  const list = allIndustries.filter((i) => {
    const matchGroup = group === 'all' || i.group === group
    if (!matchGroup) return false
    if (!q) return true
    return (
      i.name.toLowerCase().includes(q) ||
      i.summary.toLowerCase().includes(q) ||
      i.skills.some((s) => s.toLowerCase().includes(q))
    )
  })

  useEffect(() => {
    if (!activeSlug) return
    const timer = setTimeout(() => {
      document.getElementById(activeSlug)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)
    return () => clearTimeout(timer)
  }, [activeSlug])

  return (
    <>
      <PageHero
        variant="center"
        crumb="Industries"
        eyebrow="Industry Explorer"
        title={<>Thirteen industries we serve</>}
        text={<>Specialized engineering design, technical staffing, and domain recruitment across core industrial and technology sectors.</>}
        image="industry-heavy-engineering.webp"
      >
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter industries">
          {FILTERS.map((f) => {
            const on = group === f.id
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setGroup(f.id)}
                className={`rounded-[6px] border px-4 py-2 text-sm font-semibold transition-colors ${
                  on
                    ? 'border-blue bg-blue text-white'
                    : 'border-white/30 bg-white/5 text-white hover:border-white hover:bg-white/10'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </PageHero>

      <IndustryExplorer number="01" heading="Pick a sector. See what we do in it." />

      <section id="directory" className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sectors or skills (e.g. Automotive, SAP, FEA)…"
                aria-label="Search industries"
                className="min-h-[46px] w-full rounded-[8px] border border-rule bg-white pl-10 pr-10 text-sm text-ink placeholder:text-steel/70 focus:border-blue focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-steel hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="text-sm font-medium text-steel">
              Showing <span className="font-semibold text-ink">{list.length}</span> of {allIndustries.length} industries
            </p>
          </div>

          {list.length === 0 ? (
            <div className="card-lift rounded-[6px] border border-rule bg-white p-12 text-center">
              <p className="text-base font-semibold text-ink">No industries matched “{query}”.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setGroup('all')
                }}
                className="mt-4 text-sm font-semibold text-blue underline hover:text-blue"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {list.map((ind, idx) => (
                <motion.article
                  key={ind.slug}
                  id={ind.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  whileHover={reduce ? undefined : { y: -7, scale: 1.015 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24, delay: Math.min(idx * 0.03, 0.18) }}
                  className={`group card-lift scroll-mt-24 flex flex-col overflow-hidden rounded-[6px] border bg-white ${
                    activeSlug === ind.slug
                      ? 'border-2 border-blue shadow-[0_14px_34px_rgba(0,126,131,0.16)]'
                      : 'border-rule'
                  }`}
                >
                  <div className="img-zoom aspect-[16/10] w-full overflow-hidden border-b border-rule bg-slate-bg">
                    <img
                      src={`/images/${ind.image}`}
                      alt={`${ind.name} engineering`}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono text-xs font-semibold text-blue">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="mt-1 !text-xl font-bold text-ink transition-colors group-hover:text-blue">
                      {ind.name}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">{ind.summary}</p>
                    <div className="mt-4 border-t border-rule pt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-steel">Key Skill Sets</p>
                      <p className="mt-1 text-xs font-medium text-navy">{ind.skills.join(' · ')}</p>
                    </div>
                    {ind.detailLink && (
                      <Link
                        to={ind.detailLink}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue hover:text-blue"
                      >
                        Explore industry
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABand
        eyebrow="Domain Expertise"
        title="Working in one of these sectors?"
        text="Connect with our engineering and domain recruitment teams for project delivery or staffing support."
        primaryLabel="Discuss your requirement"
        primaryTo={primaryCta.to}
        secondaryLabel="Heavy Machinery"
        secondaryTo="/heavy-machinery"
      />
    </>
  )
}
