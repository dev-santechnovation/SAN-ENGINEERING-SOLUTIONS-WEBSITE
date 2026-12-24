import { Link } from 'react-router-dom'
import { works } from '../../content/projects'
import { WorkCard } from './WorkCard'

/** Up to four products on the Home page. */
export function FeaturedWork() {
  return (
    <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16" aria-label="Featured work">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">Our products</h2>
          <Link to="/products" className="font-bold text-blue hover:text-ink">View all →</Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {works.filter((w) => w.type === 'Product').slice(0, 4).map((w) => <WorkCard key={w.id} work={w} details={false} />)}
        </div>
      </div>
    </section>
  )
}
