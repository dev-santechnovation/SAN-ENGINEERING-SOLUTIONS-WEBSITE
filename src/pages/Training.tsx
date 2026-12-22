import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { PageHero } from '../components/ui/PageHero'
import { TrainingRoadmap } from '../components/v2/Compare'
import { SectionHeading } from '../components/ui/SectionHeading'
import { RevealBlock } from '../components/ui/RevealBlock'
import { training as t } from '../content/training'
import { Button, TextLink } from '../components/Button'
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
      : t.programs.find((p) => p.slug === slug)?.name

  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const n = t.programs.length

  function onKey(e: KeyboardEvent) {
    const move = (to: number) => {
      e.preventDefault()
      setActive(to)
      tabs.current[to]?.focus()
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') move((active + 1) % n)
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') move((active + n - 1) % n)
  }

  const cur = t.programs[active]

  return (
    <>
      <PageHero
        variant="wire"
        crumb="Training & Development"
        eyebrow="Training & Development"
        title={<>Industry-ready engineering training</>}
        text={<>{t.intro} Our training division also partners with NAAC-accredited institutions to build job-ready bench talent aligned with client requirements.</>}
        image="training-workstations.webp"
      >
        <Button variant="primary" to="/training-services#enquiry">{t.cta}</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="01 / Programs"
            title={t.programsHeading}
            text="Select a track to explore modules, tool exposure, and industry readiness deliverables."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div role="tablist" aria-label="Training programs" className="border-t border-rule lg:col-span-4" onKeyDown={onKey}>
              {t.programs.map((p, i) => {
                const on = i === active
                return (
                  <button
                    key={p.slug}
                    ref={(el) => { tabs.current[i] = el }}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    className={`block w-full border-b border-rule py-4 text-left text-sm font-semibold transition-all ${
                      on
                        ? 'border-l-4 border-l-teal bg-slate-bg pl-4 pr-3 text-navy'
                        : 'px-3 text-steel hover:bg-slate-bg/60 hover:text-ink'
                    }`}
                  >
                    <span className="mr-2 font-mono text-xs text-blue">0{i + 1}</span>
                    {p.name}
                  </button>
                )
              })}
            </div>

            <div className="rounded-[6px] border border-rule bg-slate-bg p-6 sm:p-9 lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cur.slug}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-2xl font-bold text-ink">{cur.name}</h3>
                  <p className="measure mt-2 text-sm text-steel">{cur.description}</p>
                  <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-blue">{t.covers}</p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {cur.covers.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 rounded-[8px] border border-rule bg-white px-4 py-3 text-sm text-ink">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-7">
                    <TextLink to={`/training-services?program=${cur.slug}#enquiry`}>{t.ask}</TextLink>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <TrainingRoadmap number="02" />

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
            <SectionHeading
              eyebrow="03 / Corporate Training"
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
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <RevealBlock direction="left" className="lg:col-span-4">
            <SectionHeading
              eyebrow="Enquiry"
              title={t.enquiry.heading}
              text="Request syllabus details, batch schedules, or custom corporate training proposals."
            />
          </RevealBlock>
          <RevealBlock direction="right" delay={0.08} className="rounded-[6px] border border-rule bg-slate-bg p-6 sm:p-10 lg:col-span-8">
            <TrainingForm program={preset} />
          </RevealBlock>
        </div>
      </section>
    </>
  )
}
