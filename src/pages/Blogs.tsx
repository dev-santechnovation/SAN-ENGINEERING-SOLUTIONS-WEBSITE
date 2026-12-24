import { useState } from 'react'
import { PageHero } from '../components/ui/PageHero'
import { CTABand } from '../components/ui/CTABand'
import { BlogCard } from '../components/ui/BlogCard'
import NotFound from './NotFound'
import { usePageMeta } from '../components/usePageMeta'
import { useBlog, type Post } from '../lib/usePosts'

export default function Blogs() {
  usePageMeta('blogs')
  const { data, error } = useBlog<{ enabled: boolean; posts: Post[] }>('/posts')
  const [category, setCategory] = useState('All')
  const posts = data?.posts ?? []
  const categories = ['All', ...new Set(posts.map((p) => p.category).filter(Boolean))]
  const shown = posts.filter((p) => category === 'All' || p.category === category)
  const featured = category === 'All' ? shown.find((p) => p.featured) : undefined
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm font-bold transition ${on ? 'border-navy bg-navy text-white' : 'border-rule bg-white text-ink hover:border-blue'}`

  // switched off in the admin: the page does not exist
  if (data && !data.enabled) return <NotFound />
  if (!data && !error) return <div className="min-h-screen bg-white" />

  return (
    <>
      <PageHero crumb="Blogs" eyebrow="Insights" title="Blogs" text="Engineering, hiring and training notes from the SAN team." image="office-coimbatore-hall.webp" />
      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          {categories.length > 2 && (
            <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
              {categories.map((c) => <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)} className={chip(c === category)}>{c}</button>)}
            </div>
          )}
          {error && <p className="text-center font-semibold text-navy">{error}</p>}
          {data && posts.length === 0 && <p className="text-center text-steel">No articles yet. Please check back soon.</p>}
          {featured && <div className="mx-auto mb-6 max-w-5xl"><BlogCard post={featured} wide /></div>}
          <div className="flex flex-wrap justify-center gap-5">
            {shown.filter((p) => p !== featured).map((p) => <div key={p._id} className="w-full sm:w-[360px]"><BlogCard post={p} /></div>)}
          </div>
        </div>
      </section>
      <CTABand eyebrow="Talk to us" title="Have a project or a hiring need?" text="Tell us what you need to design, build or staff." primaryLabel="Discuss your project" primaryTo="/contact-us" secondaryLabel="Engineering services" secondaryTo="/engineering-services" />
    </>
  )
}
