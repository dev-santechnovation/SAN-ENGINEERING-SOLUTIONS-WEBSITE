import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { recruitmentPhases, odcCaseStudy } from '../../content/sanData'
import { HorizontalShowcase } from '../../motion/components/HorizontalShowcase'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'
import { AnimatedCounter } from '../ui/AnimatedCounter'

/** 08 — Workforce delivery as a horizontal story: four recruitment phases, then the ODC case study. */
export function WorkforceStory({ number = '08' }: { number?: string }) {
  const panel = 'relative flex w-[88vw] shrink-0 snap-center flex-col justify-center sm:w-[70vw] lg:h-screen lg:w-[62vw] lg:px-14 lg:py-24'
  return (
    <section id="workforce" className="on-navy relative isolate overflow-hidden bg-navy text-white" aria-label="Workforce delivery">
      <TechnicalGrid />
      <div className="relative">
        <HorizontalShowcase label="Recruitment phases and delivery case study" className="pt-10 lg:pt-0">
          <div className="flex shrink-0 flex-col justify-center px-5 pt-16 sm:px-8 lg:h-screen lg:w-[46vw] lg:pl-[8vw] lg:pr-10 lg:pt-24">
            <p className="mono-label flex items-center gap-3 text-cyan"><span className="h-px w-10 bg-cyan" /> {number} — Workforce solutions</p>
            <h2 className="display-md mt-3 !text-white">A structured four-phase recruitment workflow.</h2>
            <p className="mono-label mt-6 hidden text-white/60 lg:block">Scroll to move through the phases →</p>
          </div>
          {recruitmentPhases.map((p, i) => (
            <article key={p.phase} className={`${panel} border-l border-white/10 p-6 lg:pt-24`}>
              <span aria-hidden="true" className="absolute right-6 top-24 font-display text-[10rem] font-extrabold leading-none text-white/[.05] lg:text-[14rem]">{i + 1}</span>
              <p className="mono-label text-amber">{p.phase}</p>
              <h3 className="mt-3 font-display text-2xl font-extrabold !text-white sm:text-4xl">{p.title}</h3>
              <p className="mt-4 max-w-lg text-white/75">{p.summary}</p>
              <ul className="mt-6 space-y-3">
                {p.items.map((it) => <li key={it} className="flex gap-3 text-[15.5px] text-white/85"><span className="mt-[11px] h-px w-6 shrink-0 bg-cyan" />{it}</li>)}
              </ul>
            </article>
          ))}
          <article className={`${panel} border-l border-white/10 bg-deep/60 p-6 lg:w-[78vw] lg:pt-24`}>
            <p className="mono-label text-amber">Featured case study</p>
            <h3 className="mt-3 max-w-[22ch] font-display text-2xl font-extrabold !text-white sm:text-4xl">{odcCaseStudy.client}</h3>
            <p className="mt-4 max-w-2xl text-white/75">{odcCaseStudy.summary}</p>
            <div className="mt-6 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
              <div className="font-display text-7xl font-extrabold text-amber sm:text-8xl"><AnimatedCounter value={odcCaseStudy.totalResources} /><span className="mono-label ml-2 block text-[11px] text-cyan">dedicated resources</span></div>
              <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {odcCaseStudy.teams.map((t) => (
                  <li key={t.name} className="border-b border-white/10 pb-2">
                    <div className="flex items-baseline justify-between gap-3"><span className="font-semibold text-white">{t.name}</span><span className="mono-label text-cyan">{t.count}</span></div>
                    <div className="mt-1.5 h-0.5 bg-white/10"><i className="block h-full bg-amber" style={{ width: `${(t.count / 30) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/staffing-solutions" className="cta cta--primary mt-8 self-start">Explore workforce solutions <ArrowRight className="cta-arrow h-4 w-4" /></Link>
          </article>
          <div className="hidden w-[8vw] shrink-0 lg:block" />
        </HorizontalShowcase>
      </div>
    </section>
  )
}
