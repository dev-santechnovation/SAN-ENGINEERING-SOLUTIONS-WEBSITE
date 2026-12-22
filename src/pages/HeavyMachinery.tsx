import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { ImageCard } from '../components/ui/ImageCard'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import { primaryCta } from '../content/site'
import { Button, TextLink } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { AssemblyScene3D } from '../components/three/AssemblyScene3D'
import { BeforeAfterSlider } from '../components/fx/BeforeAfterSlider'

const PRODUCT_GROUPS = [
  { title: 'Mining', img: 'industry-mining-and-construction.webp', desc: 'Excavators, haul trucks, drilling rigs, booms, buckets, chassis frames, and telematics.' },
  { title: 'Construction', img: 'engineering-excavator.webp', desc: 'Earthmoving machinery, loaders, hydraulic arms, cabins, and structural weldments.' },
  { title: 'Heavy Equipment', img: 'industry-heavy-engineering.webp', desc: 'Industrial gearboxes, material-handling machinery, cranes, jigs, fixtures, and tooling.' },
] as const

const SERVICES = [
  'Legacy Conversion',
  'Concept Design',
  'Product Design / Subsystem Design',
  'Design Support',
  'CAE',
  'Reverse Engineering',
  'Hydraulic Routing',
  'Harness Routing',
  'Value Engineering',
] as const

export default function HeavyMachinery() {
  usePageMeta('heavyMachinery')
  return (
    <>
      <PageHero
        variant="curtain"
        crumb="Heavy Machinery"
        trail={{ label: 'Industries', to: '/industries' }}
        eyebrow="Heavy Machinery Engineering"
        title={<>Heavy Machinery Engineering</>}
        text={<>SAN Engineering Solutions offers a complete range of engineering solutions to the heavy machinery industry — combining advanced design tools with rich domain expertise for customers across the globe.</>}
        image="industry-mining-and-construction.webp"
        videoSrc="/videos/san-heavy-energy.mp4"
      >
        <Button variant="primary" to="/contact-us?type=engineering">Discuss a program</Button>
        <Button to="/industries" variant="glass">All 13 industries</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="01 / Product Groups"
            title="Mining, construction, and heavy equipment"
          />
          <MotionList className="mt-10 grid gap-8 md:grid-cols-3">
            {PRODUCT_GROUPS.map((g, i) => (
              <MotionItem key={g.title}>
                <ImageCard
                  image={g.img}
                  alt={g.title}
                  meta={`0${i + 1} / Heavy Machinery`}
                  title={g.title}
                  text={g.desc}
                  ratio="aspect-[4/3]"
                />
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="02 / Engineering Scope"
            title="Services for heavy machinery customers"
          />
          <MotionList as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <MotionItem as="li" key={s} className="rounded-[6px] border border-rule bg-white p-5 shadow-[0_12px_28px_-20px_rgba(7,25,51,0.22)]">
                <span className="font-mono text-xs font-semibold text-blue">0{i + 1}</span>
                <p className="mt-2 text-base font-bold text-ink">{s}</p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <section className="draft-grid border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="03 / Blueprint-to-Production"
            title="Hydraulic boom blueprint to production steel"
          />
          <RevealBlock className="mt-8 overflow-hidden rounded-[6px] border border-rule bg-white shadow-[0_18px_40px_-28px_rgba(20,99,243,0.3)] p-2.5 shadow-[0_20px_50px_-34px_rgba(11,29,50,0.3)]">
            <BeforeAfterSlider
              src="/images/engineering-excavator.webp"
              beforeSrc="/images/engineering-excavator-wireframe.webp"
              alt="Hydraulic excavator arm blueprint to production comparison"
              leftLabel="Subsystem Blueprint"
              rightLabel="Production Boom"
              className="!rounded-[8px]"
            />
          </RevealBlock>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <RevealBlock direction="left" className="lg:col-span-5">
            <SectionHeading
              eyebrow="04 / Interactive Machinery Model"
              title="Inspect drivetrain subsystems"
              text="Orbit 360°, scrub the explode control, and switch between solid and wireframe modes inside the interactive CAD viewport."
            />
            <p className="mt-6"><TextLink to="/product-development">See Product Development</TextLink></p>
          </RevealBlock>
          <RevealBlock direction="right" delay={0.08} className="lg:col-span-7">
            <AssemblyScene3D className="w-full !rounded-[6px] !border-rule !shadow-none" />
          </RevealBlock>
        </div>
      </section>

      <CTABand
        eyebrow="Heavy Machinery"
        title="Start a heavy machinery project"
        text="From hydraulic booms and chassis weldments to legacy conversion and FEA validation."
        primaryLabel="Discuss a project"
        primaryTo={primaryCta.to}
        secondaryLabel="All 13 industries"
        secondaryTo="/industries"
      />
    </>
  )
}
