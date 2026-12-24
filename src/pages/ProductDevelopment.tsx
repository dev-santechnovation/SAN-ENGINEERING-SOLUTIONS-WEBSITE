import { useState } from 'react'
import { motion } from 'framer-motion'
import { PageHero } from '../components/ui/PageHero'
import { ProcessFlow } from '../components/v2/ProcessFlow'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import { primaryCta } from '../content/site'
import { Button } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { AssemblyScene3D } from '../components/three/AssemblyScene3D'

const OFFERINGS = [
  { title: 'Concept Development & Advanced Engineering', desc: 'Model theme development, criteria definition, feasibility studies, architecture layouts, and packaging design.' },
  { title: 'Re-engineering & Reverse Engineering', desc: 'Scanning, rebuilding old designs, comparing with others and redesigning parts to work better and last longer.' },
  { title: 'Detail Engineering', desc: 'Production-ready parametric 3D assemblies across plastics, sheet metal, castings, and machined components.' },
  { title: 'CAD', desc: 'Multi-CAD modelling, surfacing, assembly management, and platform conversion across CATIA, NX, Creo, and SolidWorks.' },
  { title: 'CAE Analysis', desc: 'Linear and non-linear structural FEA, thermal coupled analysis, CFD, multi-body dynamics, and fatigue validation.' },
  { title: 'Value Engineering / Value Analysis', desc: 'Planned cost cutting, better material use, lighter parts and easier manufacturing (VAVE).' },
  { title: 'Drawing Creation', desc: 'Production drawings, BOMs, exploded views, engineering graphics, and part data management.' },
  { title: 'Dimensional Management', desc: 'GD&T specification, tolerance stack-up analysis, datum strategy, and launch-readiness quality control.' },
] as const

export default function ProductDevelopment() {
  usePageMeta('productDevelopment')
  const [mode, setMode] = useState<'ev' | 'excavator'>('ev')

  return (
    <>
      <PageHero
        variant="wire"
        crumb="Product Development"
        eyebrow="Concept to launch"
        title={<>Product Development</>}
        text={<>From the first design idea, study and packaging, to final design release and launch support.</>}
        image="office-coimbatore-hall.webp"
        aside={<AssemblyScene3D className="w-full !rounded-[6px]" />}
      >
        <Button variant="primary" to="/contact-us?type=engineering">Start a project</Button>
        <Button to="/engineering-services" variant="glass">All engineering</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <RevealBlock direction="left" className="space-y-5 lg:col-span-6">
            <SectionHeading align="left"
              eyebrow="Concept to Launch"
              title="Smooth move from design approval to production"
            />
            <p className="text-[16.5px] leading-relaxed text-steel">
              Our design teams work with your teams from the idea stage, helping with early designs, feasibility and packaging for automotive, manufacturing, engineering and technology industries.
            </p>
            <p className="text-[16.5px] leading-relaxed text-steel">
              We take the design from approval to production release and support it until launch, with CAD work in all major software, GD&T, part data and engineering drawings.
            </p>
          </RevealBlock>
          <RevealBlock direction="right" delay={0.08} className="lg:col-span-6">
            <div className="img-zoom overflow-hidden rounded-[6px] border border-rule bg-slate-bg">
              <img
                src="/images/home-cad-workstation.webp"
                alt="Engineer working on 3D CAD assemblies at a workstation"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="Core Pillars"
            title="Eight core product development capabilities"
          />
          <MotionList className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OFFERINGS.map((o, i) => (
              <MotionItem key={o.title} className="rounded-[6px] border border-rule bg-white p-5 shadow-[0_12px_28px_-20px_rgba(7,25,51,0.22)] transition-colors hover:border-blue/50">
                <span className="font-mono text-xs font-semibold text-blue">0{i + 1}</span>
                <h3 className="mt-2 text-base font-bold text-ink">{o.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-steel">{o.desc}</p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <ProcessFlow />

      <section className="draft-grid border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <div className="mb-8 flex flex-col items-center gap-4">
            <SectionHeading
              eyebrow="Showcase"
              title="Production assemblies"
            />
            <div className="inline-flex rounded-[8px] border border-rule bg-slate-bg p-1 text-sm font-semibold">
              {(
                [
                  ['ev', 'EV Automotive'],
                  ['excavator', 'Excavator'],
                ] as const
              ).map(([id, label]) => {
                const active = mode === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMode(id)}
                    className={`relative rounded-[6px] px-4 py-2 transition-colors ${active ? 'text-white' : 'text-steel hover:text-ink'}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pd-mode-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        className="absolute inset-0 rounded-[6px] bg-blue"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <RevealBlock className="overflow-hidden rounded-[6px] border border-rule bg-white shadow-[0_18px_40px_-28px_rgba(20,99,243,0.3)] p-2.5 shadow-[0_20px_50px_-34px_rgba(11,29,50,0.3)]">
            <img key={mode} src={mode === 'ev' ? '/images/office-coimbatore-hall.webp' : '/images/engineering-excavator.webp'} alt={mode === 'ev' ? 'Workstations in the SAN Coimbatore office' : 'Construction machinery graphic'} loading="lazy" className="aspect-video w-full object-cover rounded-[8px]" />
          </RevealBlock>
        </div>
      </section>

      <CTABand
        eyebrow="Product Engineering"
        title="Accelerate your next product launch"
        text="Get CAD, CAE and design engineers who work to your release dates."
        primaryLabel="Discuss a project"
        primaryTo={primaryCta.to}
        secondaryLabel="Design & Support"
        secondaryTo="/design-support"
      />
    </>
  )
}
