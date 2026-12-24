import { recruitmentPhases } from '../../content/sanData'
import { SectionHeading } from '../ui/SectionHeading'
import { MotionList, MotionItem } from '../ui/MotionList'

/** Workforce delivery: the four recruitment phases side by side, in order. */
export function WorkforceStory() {
  return (
    <section id="workforce" className="scroll-mt-24 border-b border-rule bg-slate-bg/72 py-12 lg:py-16" aria-label="Workforce delivery">
      <div className="wrap">
        <SectionHeading eyebrow="How we hire" title="A clear four-step hiring process" />
        <MotionList as="ol" className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {recruitmentPhases.map((p, i) => (
            <MotionItem as="li" key={p.phase} className="card-lift flex flex-col rounded-[14px] border border-rule bg-white p-6 text-center">
              <span aria-hidden="true" className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-blue text-lg font-extrabold text-white">{i + 1}</span>
              <h3 className="mt-4 text-xl font-extrabold text-ink">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-steel">{p.summary}</p>
              <ul className="mt-5 divide-y divide-rule border-t border-rule text-[15px] text-ink">
                {p.items.map((item) => <li key={item} className="py-2.5">{item}</li>)}
              </ul>
            </MotionItem>
          ))}
        </MotionList>
      </div>
    </section>
  )
}
