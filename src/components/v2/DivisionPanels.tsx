import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SplitReveal } from '../../motion/components/SplitReveal'

const DIVISIONS = [
  { n: '01', label: 'Engineering', title: 'Engineering Services', text: 'New product design, design support, reverse engineering, cost cutting, old CAD file conversion and PLM for vehicles, aircraft and heavy machines.', img: 'home-cad-workstation.webp', alt: 'Engineer working on CAD assemblies at a dual-monitor workstation', to: '/engineering-services' },
  { n: '02', label: 'Workforce', title: 'Workforce Solutions', text: 'Permanent, contract, contract-to-hire and RPO, backed by 50+ recruiters and 3.2 lakh+ candidate profiles across India.', img: 'workforce.webp', alt: 'Workforce graphic', to: '/staffing-solutions' },
  { n: '03', label: 'Training', title: 'Training & Development', text: 'Certified industry courses for students from NAAC-accredited colleges, covering CAD, VLSI, embedded and full-stack software.', img: 'training-workstations.webp', alt: 'Engineering trainees at CAD workstations', to: '/training-services' },
]

/** 03 — Three business divisions as an expanding image-first panel set (stacked on small screens). */
export function DivisionPanels() {
  const [on, setOn] = useState(0)
  return (
    <section id="services" className="relative scroll-mt-20 bg-white py-20 lg:py-28" aria-label="Core divisions">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <p className="mono-label flex items-center gap-3 text-blue">Core divisions</p>
        <SplitReveal as="h2" className="display-lg mt-5 max-w-[16ch]">One partner for engineering, people and training.</SplitReveal>
        <div className="mt-12 flex flex-col gap-3 lg:h-[560px] lg:flex-row">
          {DIVISIONS.map((d, i) => {
            const active = on === i
            return (
              <Link
                key={d.title}
                to={d.to}
                onMouseEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                aria-label={`${d.title} — ${d.text}`}
                className="group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden bg-navy text-white transition-[flex-grow] duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] lg:min-h-0"
                style={{ flexGrow: active ? 3.2 : 1, flexBasis: 0 }}
              >
                <img src={`/images/${d.img}`} alt={d.alt} loading="lazy" className={`absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1200ms] ease-out ${active ? 'scale-105' : 'scale-100'}`} />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/55 to-midnight/10" />
                <span className="mono-label absolute left-6 top-6 text-cyan">{d.n} / {d.label}</span>
                <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center border border-white/30 transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-navy"><ArrowUpRight className="h-5 w-5" aria-hidden="true" /></span>
                <div className="p-6 sm:p-8 lg:p-5 xl:p-7">
                  <h3 className="font-display text-2xl font-extrabold !text-white sm:text-3xl lg:text-[clamp(1.2rem,1.7vw,1.875rem)]">{d.title}</h3>
                  <p className={`mt-3 max-w-md overflow-hidden text-[15.5px] leading-relaxed text-white/80 transition-all duration-500 lg:max-h-0 lg:opacity-0 ${active ? 'lg:max-h-40 lg:opacity-100' : ''}`}>{d.text}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
