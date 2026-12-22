import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Compass, Users, GraduationCap } from 'lucide-react'
import { TiltCard } from './TiltCard'

const PATHWAYS = [
  {
    icon: Compass,
    audience: 'For R&D & Engineering Leads',
    title: 'Outsource CAD, CAE & Product Design',
    meta: 'Concept → Detailing → Data Conversion',
    to: '/contact-us?type=engineering',
    action: 'Request engineering quote',
  },
  {
    icon: Users,
    audience: 'For HR & Hiring Managers',
    title: 'Hire Pre-Screened Technical Talent',
    meta: '2-hr basic TAT · 90-day replacement',
    to: '/careers?track=client',
    action: 'Share hiring requirement',
  },
  {
    icon: GraduationCap,
    audience: 'For Graduates & Corporates',
    title: 'Build Job-Ready Engineering Skills',
    meta: 'CAD · Embedded · VLSI · Full Stack',
    to: '/training-services',
    action: 'Explore training tracks',
  },
]

/**
 * High-converting B2B "Three-Buyer Blueprint" routing bar with 3D tilt & spring reveal.
 */
export function BuyerPathways() {
  const reduce = useReducedMotion()

  return (
    <section aria-label="Quick pathways" className="border-b border-rule bg-slate-bg/72 py-8">
      <div className="wrap grid gap-4 md:grid-cols-3">
        {PATHWAYS.map((p, idx) => (
          <motion.div
            key={p.title}
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ type: 'spring', stiffness: 250, damping: 23, delay: idx * 0.08 }}
          >
            <TiltCard maxTilt={5}>
              <Link
                to={p.to}
                className="group card-lift flex h-full flex-col rounded-[6px] border border-rule border-l-4 border-l-blue bg-white p-5 transition-colors hover:border-l-amber"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-blue">
                    {p.audience}
                  </span>
                  <p.icon className="h-5 w-5 shrink-0 text-navy transition-transform duration-200 group-hover:scale-110 group-hover:text-amber" />
                </div>
                <h2 className="mt-2 !text-[19px] font-bold leading-snug text-ink">{p.title}</h2>
                <p className="mt-1 text-[13px] font-medium text-steel">{p.meta}</p>
                <span className="mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-navy group-hover:text-blue">
                  {p.action}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </span>
              </Link>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
