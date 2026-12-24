import { useRef } from 'react'
import { useGsap } from '../../motion/useGsap'
import { SplitReveal } from '../../motion/components/SplitReveal'
import { AnimatedCounter } from '../ui/AnimatedCounter'
import { sanGroupTimeline } from '../../content/sanData'

/** 02 — Editorial company introduction: oversized type, centred text, drawn vertical line, big numbers. */
export function IntroStory() {
  const root = useRef<HTMLElement>(null)
  useGsap(root, ({ gsap, reduced }) => {
    if (reduced || !root.current) return
    gsap.from('[data-line]', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 60%', scrub: true } })
    gsap.from('[data-fade]', { opacity: 0, y: 28, stagger: 0.12, duration: 0.8, scrollTrigger: { trigger: '[data-fade]', start: 'top 88%', once: true } })
    gsap.from('[data-num]', { opacity: 0, y: 40, stagger: 0.14, duration: 0.9, scrollTrigger: { trigger: '[data-nums]', start: 'top 85%', once: true } })
  })
  return (
    <section ref={root} id="about-story" className="relative isolate overflow-hidden bg-slate-bg py-24 text-ink lg:py-36">
      <div aria-hidden="true" className="sec-num pointer-events-none absolute -left-4 top-6 text-blue">02</div>
      <span data-line aria-hidden="true" className="absolute bottom-0 left-[4.5%] top-0 hidden w-px bg-gradient-to-b from-blue via-cyan to-transparent lg:block" />

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-12 gap-y-14 lg:gap-x-8 px-5 sm:px-8">
        <div className="col-span-12 text-center lg:col-span-10 lg:col-start-2">
          <p className="mono-label text-blue">Who we are</p>
          <SplitReveal as="h2" className="display-md mt-6 !text-[clamp(2rem,4.2vw,4.1rem)]">
            We engineer the product, build the team behind it and train the engineers who come next.
          </SplitReveal>
          <p data-fade className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-steel">
            SAN Engineering Solutions offers CAD / CAM / CAE engineering, technical hiring and certified industry training in one place, from our Perundurai and Coimbatore offices, since 2017.
          </p>
          <ul data-fade className="mt-10 grid gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-3">
            {sanGroupTimeline.map((g) => (
              <li key={g.year} className="bg-white p-5">
                <p className="font-display text-3xl font-extrabold text-blue">{g.year}</p>
                <p className="mt-1 text-sm font-bold text-ink">{g.name}</p>
              </li>
            ))}
          </ul>
        </div>

        <div data-nums className="col-span-12 mt-6 grid grid-cols-2 gap-y-10 border-t border-rule pt-12 lg:grid-cols-3 text-center">
          {[
            { v: 2017, label: 'Established', g: false },
            { v: 50, suffix: '+', label: 'Recruiters PAN India' },
            { v: 3.2, suffix: 'L+', d: 1, label: 'Candidate profiles' },
          ].map((s) => (
            <div key={s.label} data-num>
              <div className="font-display text-5xl font-extrabold tracking-tight text-navy sm:text-6xl lg:text-7xl">
                <AnimatedCounter value={s.v} suffix={s.suffix} decimals={s.d} grouping={s.g !== false} />
              </div>
              <p className="mono-label mt-3 text-blue">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
