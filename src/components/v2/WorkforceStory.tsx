import { recruitmentPhases } from '../../content/sanData'
import { HorizontalShowcase } from '../../motion/components/HorizontalShowcase'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'

/** 08 — Workforce delivery as a horizontal story: four recruitment phases. */
export function WorkforceStory() {
  const panel = 'relative flex w-[88vw] shrink-0 snap-center flex-col justify-center sm:w-[70vw] lg:h-screen lg:w-[62vw] lg:px-14 lg:py-24'
  return (
    <section id="workforce" className="on-navy relative isolate overflow-hidden bg-navy text-white" aria-label="Workforce delivery">
      <TechnicalGrid />
      <div className="relative">
        <HorizontalShowcase label="Recruitment phases" className="pt-10 lg:pt-0">
          <div className="flex shrink-0 flex-col justify-center px-5 pt-16 sm:px-8 lg:h-screen lg:w-[46vw] lg:pl-[8vw] lg:pr-10 lg:pt-24">
            <p className="mono-label flex items-center gap-3 text-cyan">Workforce solutions</p>
            <h2 className="display-md mt-3 !text-white">A clear four-step hiring process.</h2>
            <p className="mono-label mt-6 hidden text-white/80 lg:block">Scroll to see each step →</p>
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
          <div className="hidden w-[8vw] shrink-0 lg:block" />
        </HorizontalShowcase>
      </div>
    </section>
  )
}
