import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { RevealBlock } from '../components/ui/RevealBlock'
import { training as t } from '../content/training'
import { Button } from '../components/Button'
import { TrainingForm } from '../components/forms'
import { usePageMeta } from '../components/usePageMeta'

export default function Training() {
  usePageMeta('training')
  const reduce = useReducedMotion()
  const [params] = useSearchParams()
  const slug = params.get('program')
  const preset =
    slug === 'custom'
      ? t.enquiry.customOption
      : t.groups.flatMap((g) => [...g.courses]).find((c) => c.slug === slug)?.name

  const [active, setActive] = useState(0)
  const group = t.groups[active]

  return (
    <>
      <PageHero
        variant="wire"
        crumb="Training & Development"
        eyebrow="Training & Development"
        title={<>Industry-ready engineering training</>}
        text={<>{t.intro} Our training team also works with NAAC-accredited colleges to prepare job-ready people for client needs.</>}
        image="training-workstations.webp"
      >
        <Button variant="primary" to="/training-services#enquiry">{t.cta}</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading title={t.coursesHeading} />
          <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a department">
            {t.groups.map((g, i) => (
              <button
                key={g.name}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`rounded-full border px-6 py-2.5 text-[15px] font-bold transition ${i === active ? 'border-navy bg-navy text-white' : 'border-rule bg-white text-ink hover:border-blue'}`}
              >
                {g.name}
              </button>
            ))}
          </div>

          <ul key={group.name} className="mt-10 flex flex-wrap justify-center gap-4">
            {group.courses.map((c, i) => (
              <motion.li
                key={c.slug}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
              >
                <Link
                  to={`/training-services?program=${c.slug}#enquiry`}
                  className="group card-lift flex h-full flex-col items-center rounded-[14px] border border-rule bg-white p-6 text-center transition hover:border-blue"
                >
                  <span className="rounded-full bg-pale px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-blue">{group.name}</span>
                  <h3 className="mt-4 flex-1 !text-lg font-bold text-ink group-hover:text-blue">{c.name}</h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-blue">
                    View More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-rule bg-pale py-12 lg:py-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <RevealBlock direction="left" className="img-zoom overflow-hidden rounded-[6px] border border-blue/25 bg-white">
            <img
              src={`/images/${t.custom.image.src}`}
              alt={t.custom.image.alt}
              className="aspect-[16/10] w-full object-cover"
            />
          </RevealBlock>
          <RevealBlock direction="right" delay={0.08}>
            <SectionHeading align="left"
              eyebrow="Corporate Training"
              title={t.custom.heading}
              text={t.custom.text}
            />
            <div className="mt-8">
              <Button to="/training-services?program=custom#enquiry" variant="primary">
                {t.custom.cta}
              </Button>
            </div>
          </RevealBlock>
        </div>
      </section>

      <section id="enquiry" className="bg-white/68 py-12 lg:py-16">
        <div className="wrap flex flex-col items-center gap-8">
          <RevealBlock direction="left" className="w-full">
            <SectionHeading
              eyebrow="Enquiry"
              title={t.enquiry.heading}
              text="Request syllabus details, batch schedules, or custom corporate training proposals."
            />
          </RevealBlock>
          <RevealBlock direction="right" delay={0.08} className="rounded-[6px] border border-rule bg-slate-bg p-6 sm:p-10 w-full max-w-4xl">
            <TrainingForm program={preset} />
          </RevealBlock>
        </div>
      </section>
    </>
  )
}
