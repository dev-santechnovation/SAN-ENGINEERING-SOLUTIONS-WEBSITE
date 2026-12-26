import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

// The planners file is a square with wide empty space around the mark, so it is drawn taller than the others.
const COMPANIES = [
  {
    name: 'SAN Engineering Solutions', since: 2017, url: 'https://www.sanengineeringsolutions.com/', logo: '/san-logo-color.webp', size: 'h-16',
    text: 'Our first company, started in December 2017. We help product makers design, check and improve their parts, and we find skilled engineers for their teams. Our early work was an offshore centre for CNHi with Caresoft Global.',
    points: ['CAD design, drafting and 3D modelling', 'CAE analysis and design checking', 'Permanent, contract and contract-to-hire staffing', 'Offshore Development Centres'],
  },
  {
    name: 'SAN Technovation Pvt Ltd', since: 2022, url: 'https://www.santechnovation.com/', logo: '/logos/san-technovation.png', size: 'h-16',
    text: 'Our technology company, started in 2022. It takes on electronics and software work, and builds our own software products for HR, recruitment and learning.',
    points: ['Embedded systems, PCB and VLSI design', 'Full stack software and data science', 'SAN HRMS and SAN LMS', 'CareerConnect AI job portal and ATS'],
  },
  {
    name: 'SAN Planners & Building Designs', since: 2024, url: 'https://www.sanplanners.com/', logo: '/logos/career-san-planners.jpg', size: 'h-28',
    text: 'Our civil engineering company, started in 2024. It handles building and city infrastructure work from the first plan to approval, with more than 100 projects completed.',
    points: ['Building plan approvals', '3D building design', 'Structural analysis', 'Single Window Portal approvals'],
  },
]

/** The three SAN group companies, each with its logo, what it does and a link to its own website. */
export function GroupCompanies() {
  return (
    <section id="group" aria-label="SAN group companies" className="scroll-mt-24 border-b border-rule bg-white py-12 lg:py-16">
      <div className="wrap">
        <SectionHeading eyebrow="SAN Group" title="Our companies" />
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {COMPANIES.map((c) => (
            <li key={c.url} className="flex flex-col items-center rounded-[10px] border border-rule bg-white p-6 text-center">
              <div className="flex h-28 items-center justify-center">
                <img src={c.logo} alt="" loading="lazy" className={`${c.size} w-auto mix-blend-multiply`} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">{c.name}</h3>
              <p className="mt-1 text-sm font-semibold text-blue">Since {c.since}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-steel">{c.text}</p>
              <ul className="mb-1 mt-4 w-full flex-1 divide-y divide-rule border-t border-rule">
                {c.points.map((point) => (
                  <li key={point} className="py-2 text-[15px] font-medium text-ink">{point}</li>
                ))}
              </ul>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 rounded-[6px] border border-blue px-5 py-2.5 text-sm font-bold text-blue transition-colors hover:bg-blue hover:text-white">
                Visit website<span className="sr-only"> of {c.name}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
