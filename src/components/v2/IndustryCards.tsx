import { Link } from 'react-router-dom'
import { allIndustries } from '../../content/sanData'
import { MotionList, MotionItem } from '../ui/MotionList'
import { SectionHeading } from '../ui/SectionHeading'

/** Home: every industry as a small card, each opening its place on the Industries page. */
export function IndustryCards() {
  return (
    <section id="industries" aria-label="Industries we serve" className="border-b border-rule bg-slate-bg py-12 lg:py-16">
      <div className="wrap">
        <SectionHeading title="Industries we serve" />
        <MotionList className="mt-8 flex flex-wrap justify-center gap-4">
          {allIndustries.map((x) => (
            <MotionItem key={x.slug} className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.7rem)] lg:w-[calc(20%-0.8rem)]">
              <Link to={`/industries#${x.slug}`} className="group card-lift flex h-full flex-col overflow-hidden rounded-[12px] border border-rule bg-white">
                <img src={`/images/${x.image}`} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="relative flex flex-1 items-center justify-center bg-white px-3 py-3 text-center text-[15px] font-bold leading-snug text-ink group-hover:text-blue">{x.name}</span>
              </Link>
            </MotionItem>
          ))}
        </MotionList>
      </div>
    </section>
  )
}
