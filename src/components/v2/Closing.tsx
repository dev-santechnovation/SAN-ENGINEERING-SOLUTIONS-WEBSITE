import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { allClientNames } from '../../content/sanData'
import { company, primaryCta } from '../../content/site'
import { ClientLogo } from '../ui/ClientLogo'
import { useSiteContent } from '../../lib/siteContent'
import { SplitReveal } from '../../motion/components/SplitReveal'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'
import { MagneticCTA } from '../../motion/components/MagneticCTA'

/** 10 — Partner showcase: two counter-moving logo tracks (CSS), colour in the middle and black-and-white towards the edges, pause on hover/focus, static grid when motion is reduced. */
export function LogoWall() {
  const half = Math.ceil(allClientNames.length / 2)
  const rows = [allClientNames.slice(0, half), allClientNames.slice(half)]
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-20" aria-label="Clients and partners">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <p className="mono-label flex items-center justify-center gap-3 text-blue">Clients &amp; partners</p>
        <SplitReveal as="h2" className="display-lg mx-auto mt-5 max-w-[18ch] text-center">Organizations we have supported.</SplitReveal>
      </div>
      <div className="logo-wall relative mt-12 space-y-4">
        {rows.map((r, ri) => (
          <div key={ri} className="logo-track-wrap overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <ul className={`logo-track flex w-max gap-4 ${ri ? 'logo-track--rev' : ''}`}>
              {[...r, ...r].map((c, i) => (
                <li key={`${c}-${i}`} aria-hidden={i >= r.length}><ClientLogo name={c} /></li>
              ))}
            </ul>
          </div>
        ))}
        <div aria-hidden="true" className="logo-mono logo-mono--l" />
        <div aria-hidden="true" className="logo-mono logo-mono--r" />
      </div>
    </section>
  )
}

/** 11 — Testimonials: one large quote at a time, with controls. */
export function TestimonialStage() {
  const { testimonials } = useSiteContent()
  const [i, setI] = useState(0)
  if (!testimonials.length) return null
  const t = testimonials[i % testimonials.length]
  return (
    <section className="relative overflow-hidden bg-slate-bg py-20 lg:py-28" aria-label="Client feedback">
      <div aria-hidden="true" className="pointer-events-none absolute -left-4 top-0 font-display text-[22rem] font-extrabold leading-none text-blue/[.06]">“</div>
      <div className="relative mx-auto max-w-[1100px] px-5 text-center sm:px-8">
        <p className="mono-label flex items-center justify-center gap-3 text-blue">Client feedback</p>
        <div className="mt-8 min-h-[260px]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5 }}>
              <blockquote className="font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-4xl">“{t.quote}”</blockquote>
              <figcaption className="mono-label mt-6 text-blue">{t.by}</figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex justify-center gap-2" role="tablist" aria-label="Choose a testimonial">
          {testimonials.map((x, k) => (
            <button key={x.by + k} role="tab" aria-selected={k === i} aria-label={`Testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 transition-all ${k === i ? 'w-14 bg-amber' : 'w-8 bg-ink/20 hover:bg-ink/40'}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** 12 — Conversion band */
export function ConversionBand({ title = 'Tell us what you are building.', text = 'Tell us your engineering or hiring need. Our team will reply.' }: { title?: string; text?: string }) {
  const ref = useRef<HTMLElement>(null)
  return (
    <section ref={ref} className="on-navy noise relative isolate overflow-hidden bg-[linear-gradient(135deg,#071426,#0b2242_60%,#0057b8)] py-24 text-white lg:py-36" aria-label="Contact">
      <TechnicalGrid />
      <div className="relative mx-auto max-w-[1320px] px-5 text-center sm:px-8">
        <p className="mono-label text-cyan">— Start a project —</p>
        <SplitReveal as="h2" className="display-lg mx-auto mt-6 max-w-[18ch] !text-white">{title}</SplitReveal>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/75">{text}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticCTA to={primaryCta.to}>Discuss your project</MagneticCTA>
          <a href={`mailto:${company.email}`} className="cta cta--ghost"><Mail className="h-4 w-4" aria-hidden="true" />{company.email}</a>
        </div>
        <p className="mono-label mt-8 text-white/80">Perundurai · Coimbatore · {company.hours}</p>
        <Link to="/careers" className="mono-label mt-6 inline-flex items-center gap-2 text-cyan hover:text-amber">Looking for a role? See careers <ArrowRight className="h-3.5 w-3.5" /></Link>
      </div>
    </section>
  )
}
