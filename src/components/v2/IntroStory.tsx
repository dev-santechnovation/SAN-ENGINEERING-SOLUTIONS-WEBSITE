import { useRef } from 'react'
import { useGsap } from '../../motion/useGsap'
import { SplitReveal } from '../../motion/components/SplitReveal'
import { ImageCurtain } from '../../motion/components/ImageCurtain'
import { Parallax } from '../../motion/components/Parallax'
import { AnimatedCounter } from '../ui/AnimatedCounter'
import { sanGroupTimeline } from '../../content/sanData'

/** 02 — Editorial company introduction: oversized type, overlapping parallax imagery, drawn vertical line, big numbers. */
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

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-12 gap-x-8 gap-y-14 px-5 sm:px-8">
        <div className="col-span-12 lg:col-span-7 lg:pl-10">
          <p className="mono-label flex items-center gap-3 text-blue"><span className="h-px w-10 bg-blue" /> Who we are</p>
          <SplitReveal as="h2" className="display-md mt-6 !text-[clamp(2rem,4.2vw,4.1rem)]">
            We engineer the product, build the team behind it and train the engineers who come next.
          </SplitReveal>
          <p data-fade className="mt-8 max-w-xl text-lg leading-relaxed text-steel">
            SAN Engineering Solutions brings CAD / CAM / CAE engineering, technical workforce solutions and certified industrial training together under one roof — from our Perundurai and Coimbatore offices, since 2017.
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

        <div className="relative col-span-12 lg:col-span-5">
          <Parallax speed={7}>
            <ImageCurtain src="/images/office-coimbatore.webp" alt="SAN Engineering Solutions Coimbatore office" from="right" className="aspect-[4/5] w-full" zoom>
              <span className="mono-label absolute left-3 top-3 bg-midnight/80 px-2 py-1 text-[10px] text-cyan">Coimbatore · Neelambur</span>
            </ImageCurtain>
          </Parallax>
          <Parallax speed={-10} className="absolute -bottom-10 -left-6 z-10 hidden w-[52%] sm:block lg:-left-16">
            <ImageCurtain src="/images/office-erode.webp" alt="SAN Engineering Solutions Perundurai office building" from="bottom" className="aspect-[4/3] border-[6px] border-slate-bg shadow-2xl">
              <span className="mono-label absolute bottom-2 left-2 bg-midnight/80 px-2 py-1 text-[9px] text-cyan">Perundurai · Erode</span>
            </ImageCurtain>
          </Parallax>
        </div>

        <div data-nums className="col-span-12 mt-6 grid grid-cols-2 gap-y-10 border-t border-rule pt-12 lg:grid-cols-4 lg:pl-10">
          {[
            { v: 2017, label: 'Established', g: false },
            { v: 150, suffix: '+', label: 'Recruiters PAN India' },
            { v: 3.2, suffix: 'L+', d: 1, label: 'Candidate profiles' },
            { v: 13, label: 'Industry sectors' },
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
