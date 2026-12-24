import { PageHero } from '../components/ui/PageHero'
import { EngineeringStory } from '../components/v2/EngineeringStory'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import { SoftwareStack } from '../components/ui/SoftwareStack'
import { ProcessTimeline } from '../components/ui/ProcessTimeline'
import { CHECKING_ITEMS, CONVERSION, DESIGN_ITEMS, DISCIPLINES, PRODUCT, SOURCES, TARGETS, WORKFLOW } from '../content/engineeringDetails'
import { engineering as e } from '../content/engineering'
import { primaryCta } from '../content/site'
import { odcCaseStudy, staffingModels } from '../content/sanData'
import { Button } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { AssemblyScene3D } from '../components/three/AssemblyScene3D'

function Cards({ items }: { items: ReadonlyArray<{ title: string; desc: string }> }) {
  return (
    <MotionList className="mt-8 flex flex-wrap justify-center gap-4">
      {items.map((o) => (
        <MotionItem key={o.title} className="w-full rounded-[10px] border border-rule bg-white p-5 sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
          <h3 className="!text-base font-bold text-ink">{o.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-steel">{o.desc}</p>
        </MotionItem>
      ))}
    </MotionList>
  )
}

const odc = staffingModels.find((m) => m.id === 'odc')!

export default function Engineering() {
  usePageMeta('engineering')
  return (
    <>
      <PageHero
        crumb="Engineering Services"
        eyebrow="Engineering Services"
        title="Engineering, from concept to production"
        text={e.intro}
        image="industry-automotive.webp"
        videoSrc="/videos/san-automotive-aero.mp4"
        aside={<AssemblyScene3D className="w-full !rounded-[6px]" />}
      >
        <Button to="/contact-us?type=engineering" variant="primary">Discuss a project</Button>
        <Button to="/engineering-services#product-development" variant="glass">Product Development</Button>
      </PageHero>

      <EngineeringStory />

      {/* One simple view: the steps we handle in-house, then each service in a line or two */}
      <section className="border-b border-rule bg-white py-12 lg:py-16">
        <div className="wrap">
          <h2 className="text-center">In-house expertise</h2>
          <ol className="mt-8 grid gap-2 sm:grid-cols-2 lg:flex lg:gap-1">
            {e.process.steps.map((step, i) => (
              <li
                key={step}
                className={`flex min-h-[76px] flex-1 items-center justify-center rounded-[10px] px-4 py-3 text-center text-[15px] font-bold leading-snug text-white lg:rounded-none lg:px-5 lg:[clip-path:polygon(0_0,calc(100%-16px)_0,100%_50%,calc(100%-16px)_100%,0_100%,16px_50%)] ${i % 2 ? 'bg-navy' : 'bg-blue'}`}
              >
                {step}
              </li>
            ))}
          </ol>

          <h2 className="mt-14 text-center">Our services</h2>
          <dl className="mx-auto mt-8 max-w-4xl space-y-4">
            {e.services.map((service) => (
              <div key={service.title} className="text-[17px] leading-relaxed">
                <dt className="inline font-bold text-blue">{service.title}: </dt>
                <dd className="inline text-ink">{service.summary}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="product-development" className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading title="Product Development" text="From the first design idea, study and packaging, to final design release and launch support." />
          <Cards items={PRODUCT} />
        </div>
      </section>

      <section id="design-support" className="border-b border-rule bg-white py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading title="Design &amp; Support" text="Design and checking support for automotive, aerospace, heavy machinery and industry." />
          <Cards items={DISCIPLINES} />
          <dl className="mx-auto mt-10 max-w-4xl space-y-4 text-[17px] leading-relaxed">
            <div>
              <dt className="inline font-bold text-blue">Design: </dt>
              <dd className="inline text-ink">{DESIGN_ITEMS.join(', ')}.</dd>
            </div>
            <div>
              <dt className="inline font-bold text-blue">Checking: </dt>
              <dd className="inline text-ink">{CHECKING_ITEMS.join(', ')}.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="data-conversion" className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading title="Data Conversion" text="We turn old 2D drawings into 3D models and move assemblies between major CAD software." />
          <MotionList className="mt-8 grid gap-4 lg:grid-cols-3">
            {CONVERSION.map((o) => (
              <MotionItem key={o.title} className="rounded-[10px] border border-rule bg-white p-5">
                <h3 className="!text-base font-bold text-ink">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{o.desc}</p>
                <ul className="mt-4 space-y-1.5 border-t border-rule pt-3 text-sm text-ink">
                  {o.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </MotionItem>
            ))}
          </MotionList>
          <dl className="mx-auto mt-10 max-w-4xl space-y-2 text-center text-[17px] leading-relaxed">
            <div>
              <dt className="inline font-bold text-blue">From: </dt>
              <dd className="inline text-ink">{SOURCES.join(', ')}</dd>
            </div>
            <div>
              <dt className="inline font-bold text-blue">To: </dt>
              <dd className="inline text-ink">{TARGETS.join(', ')}</dd>
            </div>
          </dl>
          <div className="mt-10">
            <ProcessTimeline interactive={false} columns={4} steps={WORKFLOW} />
          </div>
        </div>
      </section>

      <section id="odc" className="border-b border-rule bg-white py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading title="Offshore Development Centre" text={odc.description} />
          <p className="mt-4 text-center text-[17px] text-ink">
            <span className="font-bold text-blue">Best for: </span>{odc.bestFor}.
          </p>
          <h3 className="mt-10 text-center">{odcCaseStudy.client}: {odcCaseStudy.totalResources} dedicated resources</h3>
          <p className="mx-auto mt-3 max-w-3xl text-center text-steel">{odcCaseStudy.summary}</p>
          <MotionList className="mt-8 flex flex-wrap justify-center gap-4">
            {odcCaseStudy.teams.map((t) => (
              <MotionItem key={t.name} className="w-full rounded-[10px] border border-rule bg-slate-bg p-5 sm:w-[340px]">
                <p className="num font-display text-3xl font-extrabold text-blue">{t.count}</p>
                <h4 className="mt-1 text-lg font-bold text-ink">{t.name}</h4>
                <p className="mt-2 text-sm leading-relaxed text-steel">{t.scope}</p>
              </MotionItem>
            ))}
          </MotionList>
          <p className="mx-auto mt-10 max-w-3xl text-center text-steel">{odcCaseStudy.npdNote}</p>
          <dl className="mx-auto mt-5 max-w-4xl space-y-2 text-center text-[17px] leading-relaxed">
            {odcCaseStudy.regions.map((r) => (
              <div key={r.region}>
                <dt className="inline font-bold text-blue">{r.region}: </dt>
                <dd className="inline text-ink">{r.sites.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Software & Technical Platform Matrix */}
      <SoftwareStack bg="bg-white/68" />

      <section className="draft-grid border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="Showcase"
            title="Engineering in production"
          />
          <RevealBlock className="mt-8 overflow-hidden rounded-[6px] border border-rule bg-white shadow-[0_18px_40px_-28px_rgba(20,99,243,0.3)] p-2.5 shadow-[0_20px_50px_-34px_rgba(11,29,50,0.3)]">
            <img src={`/images/${e.image.src}`} alt={e.image.alt} loading="lazy" className="aspect-video w-full object-cover rounded-[8px]" />
          </RevealBlock>
        </div>
      </section>

      <CTABand
        eyebrow="Engineering Enquiry"
        title={e.closing.heading}
        text="Share your CAD software, work needed or deadline and talk directly to our engineering leads."
        primaryLabel={e.closing.cta}
        primaryTo={primaryCta.to}
        secondaryLabel="Workforce solutions"
        secondaryTo="/staffing-solutions"
      />
    </>
  )
}
