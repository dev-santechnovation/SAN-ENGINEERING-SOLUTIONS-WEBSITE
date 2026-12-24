import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { CTABand } from '../components/ui/CTABand'
import { Button } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { odcCaseStudy, staffingModels } from '../content/sanData'

const model = staffingModels.find((m) => m.id === 'odc')!

export default function Odc() {
  usePageMeta('odc')
  return (
    <>
      <PageHero
        crumb="ODC"
        eyebrow={model.subtitle}
        title="Offshore Development Centre"
        text={model.description}
      >
        <Button variant="primary" to="/contact-us?type=staffing">Set up an ODC</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="Featured case study"
            title={`${odcCaseStudy.client}: ${odcCaseStudy.totalResources} dedicated resources`}
            text={odcCaseStudy.summary}
          />
          <MotionList className="mt-10 flex flex-wrap justify-center gap-5">
            {odcCaseStudy.teams.map((t) => (
              <MotionItem key={t.name} className="card-lift w-full rounded-[12px] border border-rule bg-white p-6 sm:w-[340px]">
                <p className="num font-display text-3xl font-extrabold text-blue">{t.count}</p>
                <h3 className="mt-1 text-lg font-bold text-ink">{t.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-steel">{t.scope}</p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading eyebrow="Where it works" title="Sites supported" text={odcCaseStudy.npdNote} />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
            {odcCaseStudy.regions.map((r) => (
              <div key={r.region} className="rounded-[12px] border border-rule bg-white p-6 text-center">
                <h3 className="text-lg font-bold text-ink">{r.region}</h3>
                <p className="mt-2 text-steel">{r.sites.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Offshore teams"
        title="Plan your own development centre"
        text={`Best for: ${model.bestFor}.`}
        primaryLabel="Discuss your requirement"
        primaryTo="/contact-us?type=staffing"
        secondaryLabel="Workforce solutions"
        secondaryTo="/staffing-solutions"
      />
    </>
  )
}
