import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { EngineeringStory } from '../components/v2/EngineeringStory'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import { SoftwareStack } from '../components/ui/SoftwareStack'
import { engineering as e } from '../content/engineering'
import { engineeringValueChain } from '../content/sanData'
import { primaryCta } from '../content/site'
import { Button } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { AssemblyScene3D } from '../components/three/AssemblyScene3D'

const SUB_PAGES = [
  {
    num: '01',
    title: 'Product Development',
    desc: 'Theme development, criteria definition, CAD, CAE, reverse engineering, VAVE, drawings, and GD&T.',
    to: '/product-development',
  },
  {
    num: '02',
    title: 'Design & Support',
    desc: 'Castings, forgings, structures, sheetmetal, harnesses, tooling, hydraulics, plastics, and design checking.',
    to: '/design-support',
  },
  {
    num: '03',
    title: 'Data Conversion',
    desc: '2D legacy prints to 3D parametric models, cross-CAD migration, and engineering data clean-up.',
    to: '/data-conversion',
  },
] as const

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
        <Button to="/product-development" variant="glass">Product Development</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-16">
        <MotionList className="wrap grid gap-6 md:grid-cols-3">
          {SUB_PAGES.map((s) => (
            <MotionItem key={s.to}>
              <Link
                to={s.to}
                className="group card-lift flex h-full flex-col rounded-[6px] border border-rule bg-slate-bg p-5 transition-colors hover:bg-white"
              >
                <span className="font-mono text-xs font-semibold text-blue">{s.num}</span>
                <h2 className="mt-2 !text-xl font-bold text-ink transition-colors group-hover:text-blue">
                  {s.title}
                </h2>
                <p className="mt-2 flex-1 text-sm text-steel">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-blue group-hover:text-blue">
                  Explore page
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </MotionItem>
          ))}
        </MotionList>
      </section>

      <EngineeringStory />

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="Engineering Value Chain"
            title="Design, development, and lifecycle support"
            text="Full support: mechanical design, embedded, digital conversion, simulation, manufacturing and technical manuals."
          />
          <MotionList as="ol" className="mt-10 divide-y divide-rule border-y border-rule">
            {engineeringValueChain.map((v, i) => (
              <MotionItem
                as="li"
                key={v.name}
                className="grid gap-3 py-5 transition-colors hover:bg-slate-bg/60 sm:grid-cols-[52px_1fr_auto] sm:items-start sm:px-3"
              >
                <span className="font-mono text-xs font-semibold text-blue">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{v.name}</h3>
                  <p className="mt-1 text-sm text-steel">{v.detail}</p>
                </div>
                <span className="w-fit rounded-full border border-rule bg-slate-bg px-3 py-1 text-[13px] font-semibold uppercase tracking-wider text-navy">
                  {v.phase}
                </span>
              </MotionItem>
            ))}
          </MotionList>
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
        secondaryLabel="Product Development"
        secondaryTo="/product-development"
      />
    </>
  )
}
