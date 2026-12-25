import { useState } from 'react'
import { PageHero } from '../components/ui/PageHero'
import { CTABand } from '../components/ui/CTABand'
import { WorkCard } from '../components/ui/WorkCard'
import { usePageMeta } from '../components/usePageMeta'
import { works, type Work } from '../content/projects'
import { useBlog } from '../lib/usePosts'

type Stored = Omit<Work, 'id' | 'type'> & { _id: string }

const PAGE = {
  Product: { key: 'products', title: 'Products', text: 'Software built by the SAN group for HR, recruitment and learning.', cta: 'Want to see a demo?' },
  Project: { key: 'projects', title: 'Projects', text: 'Engineering work delivered for our clients.', cta: 'Have a similar project?' },
} as const

/** The Products page and the Projects page: the same layout over one list. */
export default function Projects({ type }: { type: Work['type'] }) {
  const page = PAGE[type]
  usePageMeta(page.key)
  const [industry, setIndustry] = useState('All')
  // Products are written in the code; projects are added in /admin
  const stored = useBlog<{ projects: Stored[] }>('/projects')
  const loading = type === 'Project' && !stored.data && !stored.error
  const mine: readonly Work[] = type === 'Product' ? works : (stored.data?.projects ?? []).map((p) => ({ ...p, id: p._id, type: 'Project' }))
  const industries = ['All', ...new Set(mine.map((w) => w.industry).filter(Boolean))]
  const shown = mine.filter((w) => industry === 'All' || w.industry === industry)
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm font-bold transition ${on ? 'border-navy bg-navy text-white' : 'border-rule bg-white text-ink hover:border-blue'}`

  return (
    <>
      <PageHero crumb={page.title} eyebrow="Our work" title={page.title} text={page.text} image="office-coimbatore-hall.webp" />
      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          {industries.length > 2 && (
            <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by industry">
              {industries.map((i) => <button key={i} type="button" aria-pressed={i === industry} onClick={() => setIndustry(i)} className={chip(i === industry)}>{i}</button>)}
            </div>
          )}
          {!loading && mine.length === 0 && <p className="py-6 text-center text-lg text-steel">Our projects will be listed here soon.</p>}
          <div className="flex flex-wrap items-stretch justify-center gap-5">
            {shown.map((w) => <div key={w.id} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.94rem)]"><WorkCard work={w} /></div>)}
          </div>
        </div>
      </section>
      <CTABand eyebrow="Talk to us" title={page.cta} text="Tell us what you need to design, build or staff." primaryLabel="Discuss your project" primaryTo="/contact-us" secondaryLabel="Engineering services" secondaryTo="/engineering-services" />
    </>
  )
}
