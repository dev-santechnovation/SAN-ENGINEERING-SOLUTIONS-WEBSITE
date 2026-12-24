import { useSiteContent } from '../lib/siteContent'
import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { company } from '../content/site'
import { facilityCities } from '../content/sanData'
import { scrollToTarget } from '../motion/MotionProvider'

const FOOTER_SERVICES = [
  { label: 'Engineering Services', to: '/engineering-services' },
  { label: 'Product Development', to: '/engineering-services#product-development' },
  { label: 'Design & Support', to: '/engineering-services#design-support' },
  { label: 'Data Conversion', to: '/engineering-services#data-conversion' },
  { label: 'Offshore Development Centre', to: '/engineering-services#odc' },
  { label: 'Workforce Solutions', to: '/staffing-solutions' },
  { label: 'Training & Development', to: '/training-services' },
]

const FOOTER_COMPANY = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Industries', to: '/industries' },
  { label: 'Products', to: '/products' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Careers — Job Seekers', to: '/careers' },
  { label: 'Careers — Employers', to: '/careers?track=client' },
  { label: 'Contact Us', to: '/contact-us' },
]

const GROUP_COMPANIES = [
  { name: 'SAN Engineering Solutions', since: 2017, url: 'https://www.sanengineeringsolutions.com/' },
  { name: 'SAN Technovation Pvt Ltd', since: 2022, url: 'https://www.santechnovation.com/' },
  { name: 'SAN Planners & Building Designs', since: 2024, url: 'https://www.sanplanners.com/' },
]

export function Footer() {
  const { blog } = useSiteContent()
  return (
    <footer className="relative overflow-hidden border-t border-rule bg-white text-ink">
      
      <div aria-hidden="true" className="relative h-1 w-full bg-amber" />
      <div className="wrap relative py-12 lg:py-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex"><img src="/san-logo-color.webp" alt={company.name} width={720} height={295} className="h-11 w-auto" /></span>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel">
              Engineering, hiring and training partner for manufacturers and technology companies across {facilityCities.join(', ')} and client locations across India.
            </p>
            <p className="mt-5">
              <a
                href={`mailto:${company.email}`}
                className="text-sm font-semibold text-blue underline decoration-blue/40 underline-offset-4 transition hover:decoration-blue"
              >
                {company.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-steel">
              {company.phones.map((ph, i) => (
                <span key={ph}>
                  {i > 0 && ' | '}
                  <a href={`tel:${ph.replace(/\s/g, '')}`} className="hover:text-blue">{ph}</a>
                </span>
              ))}
            </p>
            <p className="mt-1 text-xs text-steel">{company.hours}</p>
            <p className="mt-1 text-xs text-steel">GSTIN: {company.gstin}</p>
          </div>

          <div className="lg:col-span-3">
            <p className="mono-label text-blue">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="inline-block text-steel transition duration-200 hover:translate-x-1 hover:text-blue">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mono-label text-blue">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COMPANY.filter((n) => blog.enabled || n.to !== '/blogs').map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="inline-block text-steel transition duration-200 hover:translate-x-1 hover:text-blue">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="mono-label text-blue">SAN Group</p>
            <ul className="mt-4 space-y-2 text-sm text-steel">
              {GROUP_COMPANIES.map((g) => (
                <li key={g.url}>
                  <a href={g.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-blue hover:underline">
                    {g.name} ({g.since})
                    <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-6 border-t border-rule pt-8 md:grid-cols-3">
          {company.offices.map((o) => (
            <address key={o.city} className="not-italic text-sm">
              <p className="font-semibold text-ink">{o.city} Office</p>
              <p className="mt-1.5 leading-relaxed text-steel">{o.lines}</p>
            </address>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5 text-xs text-steel">
          <p>© 2026 {company.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Perundurai · Coimbatore — Tamil Nadu, India</p>
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-rule px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-amber hover:bg-amber"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
