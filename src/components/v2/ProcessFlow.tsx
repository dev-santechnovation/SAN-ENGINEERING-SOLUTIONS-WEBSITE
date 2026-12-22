import { useRef, useState } from 'react'
import { engineering } from '../../content/engineering'
import { engineeringValueChain } from '../../content/sanData'
import { useGsap } from '../../motion/useGsap'
import { SplitReveal } from '../../motion/components/SplitReveal'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'

/** 06 — Verified 7-step product flow, a scroll-drawn SVG spine with active nodes and expandable stage detail. */
export function ProcessFlow({ number = '06' }: { number?: string }) {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(0)
  const steps = engineering.process.steps
  const detail = [
    'Assess technical and commercial viability against the target specification before design effort is committed.',
    'Explore architectures, packaging and layouts; define the criteria the design must meet.',
    'Parametric 3D modelling, assemblies, drawings and GD&T in the client’s CAD environment.',
    'Refine for performance, weight, cost and manufacturability (DFM / DFX).',
    'Validate virtually with structural, thermal, CFD and motion analysis before a prototype is built.',
    'Convert legacy 2D and neutral data into native 3D models and clean, usable drawing packages.',
    'Multi-view assembly manuals, parts catalogues and SOPs published from the released design.',
  ]
  useGsap(root, ({ gsap, reduced }) => {
    if (reduced || !root.current) return
    const spine = root.current.querySelector<SVGPathElement>('[data-spine]')
    if (spine) {
      const len = spine.getTotalLength()
      gsap.set(spine, { strokeDasharray: len, strokeDashoffset: len })
      gsap.to(spine, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } })
    }
    gsap.utils.toArray<HTMLElement>('[data-node]').forEach((n) => {
      gsap.from(n, { opacity: 0, x: -30, duration: 0.7, scrollTrigger: { trigger: n, start: 'top 85%', once: true } })
    })
  })
  return (
    <section ref={root} className="on-navy relative isolate overflow-hidden bg-navy py-20 text-white lg:py-28" aria-label="Engineering process">
      <TechnicalGrid />
      <div className="relative mx-auto grid max-w-[1320px] grid-cols-12 gap-x-10 gap-y-12 px-5 sm:px-8">
        <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="mono-label flex items-center gap-3 text-cyan"><span className="h-px w-10 bg-cyan" /> {number} — Process</p>
          <SplitReveal as="h2" className="display-lg mt-5 !text-white">{engineering.process.heading}</SplitReveal>
          <p className="mt-6 max-w-md text-white/75">Seven stages, each with a clear hand-off. Select a stage to see what happens in it.</p>
          <ul className="mt-8 hidden grid-cols-2 gap-x-6 gap-y-2 lg:grid">
            {engineeringValueChain.slice(0, 6).map((v) => <li key={v.name} className="mono-label text-[10px] text-white/45">{v.name}</li>)}
          </ul>
        </div>
        <div data-steps className="relative col-span-12 lg:col-span-7">
          <svg aria-hidden="true" className="absolute left-[19px] top-4 h-[calc(100%-2rem)] w-2 overflow-visible" preserveAspectRatio="none" viewBox="0 0 2 100">
            <path d="M1 0V100" stroke="rgba(255,255,255,.14)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path data-spine d="M1 0V100" stroke="#00d4ff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="space-y-3">
            {steps.map((s, i) => {
              const on = open === i
              return (
                <li key={s} data-node className="relative pl-14">
                  <span className={`absolute left-0 top-3 grid h-10 w-10 place-items-center rounded-full border font-display text-sm font-bold transition-colors ${on ? 'border-amber bg-amber text-navy' : 'border-cyan/60 bg-navy text-cyan'}`}>{i + 1}</span>
                  <button type="button" aria-expanded={on} aria-controls={`step-${i}`} onClick={() => setOpen(on ? -1 : i)} className="flex w-full items-center justify-between gap-4 border-b border-white/12 py-4 text-left">
                    <span className={`font-display text-xl font-bold transition-colors sm:text-2xl ${on ? '!text-white' : '!text-white/70'}`}>{s}</span>
                    <span aria-hidden="true" className={`text-2xl text-cyan transition-transform ${on ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  <div id={`step-${i}`} role="region" className={`grid transition-all duration-500 ease-out ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <p className="overflow-hidden pr-8 text-[15.5px] leading-relaxed text-white/75"><span className="block pb-4 pt-3">{detail[i]}</span></p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
