import { useSiteContent } from '../lib/siteContent'
import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { company } from '../content/site'
import { facilityCities } from '../content/sanData'

const FOOTER_SERVICES = [
  { label: 'Engineering Services', to: '/engineering-services' },
  { label: 'Product Development', to: '/product-development' },
  { label: 'Design & Support', to: '/design-support' },
  { label: 'Data Conversion', to: '/data-conversion' },
  { label: 'Workforce Solutions', to: '/staffing-solutions' },
  { label: 'Training & Development', to: '/training-services' },
]

const FOOTER_COMPANY = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Industries', to: '/industries' },
  { label: 'Heavy Machinery', to: '/heavy-machinery' },
  { label: 'Careers — Job Seekers', to: '/careers' },
  { label: 'Careers — Employers', to: '/careers?track=client' },
  { label: 'Contact Us', to: '/contact-us' },
]

const GROUP_COMPANIES = [
  'SAN Engineering Solutions (2017)',
  'SAN Technovation Pvt Ltd (2022)',
  'SAN Planners & Building Designs (2024)',
]

export function Footer() {
  useSiteContent()
  return (
    <footer className="on-navy relative overflow-hidden bg-midnight text-white">
      <div aria-hidden="true" className="blueprint-overlay absolute inset-0 opacity-18 pointer-events-none" />
      <div aria-hidden="true" className="relative h-1 w-full bg-amber" />
      <div className="wrap relative py-12 lg:py-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-block rounded-[6px] bg-white px-3 py-2">
              <img
                src="/san-logo.png"
                alt={company.name}
                width={3122}
                height={1280}
                className="h-9 w-auto"
              />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Integrated engineering, technical workforce, and industrial training partner serving OEMs and technology leaders across {facilityCities.join(', ')} and pan-India client hubs.
            </p>
            <p className="mt-5">
              <a
                href={`mailto:${company.email}`}
                className="text-sm font-semibold text-white underline decoration-stone/60 underline-offset-4 transition hover:text-stone hover:decoration-stone"
              >
                {company.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-white/75">
              {company.phones.map((ph, i) => (
                <span key={ph}>
                  {i > 0 && ' | '}
                  <a href={`tel:${ph.replace(/\s/g, '')}`} className="hover:text-white">{ph}</a>
                </span>
              ))}
            </p>
            <p className="mt-1 text-xs text-white/60">{company.hours}</p>
            <p className="mt-1 text-xs text-white/60">GSTIN: {company.gstin}</p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-white/80 transition hover:text-stone">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COMPANY.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-white/80 transition hover:text-stone">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">SAN Group</p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {GROUP_COMPANIES.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-6 border-t border-white/12 pt-8 md:grid-cols-3">
          {company.offices.map((o) => (
            <address key={o.city} className="not-italic text-sm">
              <p className="font-semibold text-white">{o.city} Office</p>
              <p className="mt-1.5 leading-relaxed text-white/70">{o.lines}</p>
            </address>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 text-xs text-white/60">
          <p>© 2026 {company.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Perundurai · Coimbatore — Tamil Nadu, India</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-amber hover:bg-amber hover:text-white"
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
