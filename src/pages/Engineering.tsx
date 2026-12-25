import { PageHero } from '../components/ui/PageHero'
import { EngineeringStory } from '../components/v2/EngineeringStory'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { CTABand } from '../components/ui/CTABand'
import { SoftwareStack } from '../components/ui/SoftwareStack'
import { CAD_SERVICES, CHECKING_ITEMS, DELIVERABLES, DESIGN_ITEMS, DISCIPLINES, PRODUCT } from '../content/engineeringDetails'
import { engineering as e } from '../content/engineering'
import { primaryCta } from '../content/site'
import { odcCaseStudy, staffingModels } from '../content/sanData'
import { Button } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { AssemblyScene3D } from '../components/three/AssemblyScene3D'

function Cards({ items, cols = 'lg:grid-cols-4' }: { items: ReadonlyArray<{ title: string; desc: string }>; cols?: string }) {
  return (
    <MotionList className={`mt-8 grid gap-4 sm:grid-cols-2 ${cols}`}>
      {items.map((o) => (
        <MotionItem key={o.title} className="rounded-[10px] border border-rule bg-white p-5 text-center">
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
        eyebrow="CAD Engineering Services"
        title="CAD engineering, from concept to production"
        text="3D modelling, 2D drafting, reverse engineering, CAE analysis and design checking for product and manufacturing teams."
        image="industry-automotive.webp"
        videoSrc="/videos/san-automotive-aero.mp4"
        aside={<AssemblyScene3D className="w-full !rounded-[6px]" />}
      >
        <Button to="/contact-us?type=engineering" variant="primary">Discuss a project</Button>
        <Button to="/engineering-services#product-development" variant="glass">Product Development</Button>
      </PageHero>

      <EngineeringStory />

      {/* What we model, draw and check */}
      <section id="cad-services" className="border-b border-rule bg-white py-12 lg:py-16">
        <div className="wrap">
          <h2 className="text-center">CAD services</h2>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAD_SERVICES.map((service) => (
              <div key={service.title} className="rounded-[10px] border border-rule bg-slate-bg p-5 text-center">
                <dt className="font-bold text-blue">{service.title}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-ink">{service.desc}</dd>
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
          <SectionHeading title="Design &amp; Support" text="CAD design and checking support for automotive, aerospace, heavy machinery and industry." />
          <Cards items={DISCIPLINES} cols="lg:grid-cols-3" />
          {/* full-width rows, so their edges line up with the cards above */}
          {[['Design', DESIGN_ITEMS], ['Checking', CHECKING_ITEMS]].map(([name, items]) => (
            <div key={name as string} className="mt-4 rounded-[10px] border border-rule bg-slate-bg p-5 text-center">
              <h3 className="!text-base font-bold text-blue">{name}</h3>
              <ul className="mt-4 flex flex-wrap justify-center gap-3">
                {(items as readonly string[]).map((item) => (
                  <li key={item} className="flex min-h-[52px] w-full items-center justify-center rounded-[8px] border border-rule bg-white px-3 py-2 text-[15px] leading-snug text-ink sm:w-[calc(50%-0.375rem)] lg:w-[calc(25%-0.5625rem)]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* The order a job moves through */}
      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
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
        </div>
      </section>

      <section id="deliverables" className="border-b border-rule bg-white py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading title="What you get" text="Files and documents we hand over at the end of CAD work." />
          <Cards items={DELIVERABLES} cols="lg:grid-cols-3" />
        </div>
      </section>

      {/* Software & Technical Platform Matrix */}
      <SoftwareStack bg="bg-slate-bg/72" />

      <section id="odc" className="border-b border-rule bg-white py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading title="Offshore Development Centre" text="Build your own offshore CAD team for mechanical design, wiring harness, hydraulics and technical manuals, matched to your project plan." />
          <p className="mt-4 text-center text-[17px] text-ink">
            <span className="font-bold text-blue">Best for: </span>{odc.bestFor}.
          </p>
          <h3 className="mt-10 text-center">{odcCaseStudy.client}: {odcCaseStudy.totalResources} dedicated resources</h3>
          <p className="mx-auto mt-3 max-w-3xl text-center text-steel">{odcCaseStudy.summary}</p>
          <MotionList className="mt-8 flex flex-wrap justify-center gap-4">
            {odcCaseStudy.teams.map((t) => (
              <MotionItem key={t.name} className="w-full rounded-[10px] border border-rule bg-slate-bg p-5 text-center sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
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
