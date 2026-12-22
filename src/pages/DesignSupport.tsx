import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import { primaryCta } from '../content/site'
import { Button, TextLink } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { BeforeAfterSlider } from '../components/fx/BeforeAfterSlider'

const OFFERINGS = [
  { title: 'Castings and Forgings', desc: 'Draft angles, fillets, core design, and machining allowances for cast/forged components.' },
  { title: 'Mechanical Structures', desc: 'Weldments, chassis frames, booms, brackets, and load-bearing assemblies.' },
  { title: 'Electrical Schematics', desc: 'Control circuits, power distribution diagrams, and cross-referenced schematics.' },
  { title: 'Assemblies', desc: 'Top-down parametric assemblies, kinematic joints, BOMs, and clearance studies.' },
  { title: 'Sheetmetal', desc: 'Enclosures, cab panels, brackets, bend tables, and laser/punch flat patterns.' },
  { title: 'Electrical Harnesses', desc: '3D routing, connector selection, splice tables, and formboard drawings.' },
  { title: 'Tooling', desc: 'Jigs, fixtures, gauges, press tools, and production-floor support tooling.' },
  { title: 'Hydraulics', desc: 'Manifold routing, cylinders, valves, rigid tubes, flexible hoses, and integration.' },
  { title: 'Plastics', desc: 'Interior/exterior trims, snap-fits, ribs, bosses, and DFM wall-thickness checks.' },
] as const

const DESIGN_ITEMS = [
  'Concept development',
  'Component layout',
  '3D modeling',
  '2D drafting',
  'Model Based Definition (MBD)',
  'Bill of Materials (BOM)',
  'Tolerance analysis',
] as const

const CHECKING_ITEMS = [
  'Engineering design checking',
  'Drafting review',
  'Assembly check',
  'Interference validation',
  'GD&T verification',
  'Drafting checking',
  '3D model checking',
  'Product view validation',
] as const

export default function DesignSupport() {
  usePageMeta('designSupport')
  const reduce = useReducedMotion()
  const [tab, setTab] = useState<'design' | 'checking'>('design')

  return (
    <>
      <PageHero
        variant="wire" accent="#00d4ff"
        crumb="Design &amp; Support"
        trail={{ label: 'Services', to: '/engineering-services' }}
        eyebrow="Engineering Services"
        title={<>Design &amp; Support</>}
        text={<>SAN Engineering Solutions has engineers providing dedicated engineering design and checking support for prestigious clients across automotive, aerospace, heavy machinery, and industrial sectors.</>}
        image="about-turbine-review.webp"
      >
        <Button variant="primary" to="/contact-us?type=engineering">Request design support</Button>
        <Button to="/data-conversion" variant="glass">Data Conversion</Button>
      </PageHero>

      <section className="draft-grid border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="01 / Design Disciplines"
            title="Nine core mechanical &amp; electrical disciplines"
            text="Production-ready component design, harness routing, hydraulic layouts, and tooling engineered for manufacturability."
          />
          <MotionList className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OFFERINGS.map((o, i) => (
              <MotionItem key={o.title} className="rounded-[6px] border border-rule bg-white p-6 shadow-[0_12px_28px_-20px_rgba(7,25,51,0.22)] transition-colors hover:border-blue/50 hover:bg-slate-bg/50">
                <span className="font-mono text-xs font-semibold text-blue">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-ink">{o.title}</h3>
                <p className="mt-2 text-sm text-steel">{o.desc}</p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="02 / Validation &amp; QA"
              title="Design and independent checking"
            />
            <div className="inline-flex rounded-[8px] border border-rule bg-white p-1 text-sm font-semibold">
              {(
                [
                  ['design', 'Design'],
                  ['checking', 'Checking'],
                ] as const
              ).map(([id, label]) => {
                const active = tab === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    className={`relative rounded-[6px] px-5 py-2 transition-colors ${active ? 'text-white' : 'text-steel hover:text-ink'}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="ds-tab-pill"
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

          <div className="mt-8 rounded-[6px] border border-rule bg-white p-6 shadow-[0_12px_28px_-20px_rgba(7,25,51,0.22)] lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-xl font-bold text-ink">
                  {tab === 'design' ? 'Design Deliverables' : 'Checking & Verification Scope'}
                </h3>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {(tab === 'design' ? DESIGN_ITEMS : CHECKING_ITEMS).map((item, i) => (
                    <li key={item} className="rounded-[8px] border border-rule bg-slate-bg p-4 text-sm font-medium text-ink">
                      <span className="mr-2 font-mono text-xs text-blue">0{i + 1}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="draft-grid border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="03 / CAD Showcase"
            title="Blueprint to finished structural assembly"
          />
          <RevealBlock className="mt-8 overflow-hidden rounded-[6px] border border-rule bg-white shadow-[0_18px_40px_-28px_rgba(20,99,243,0.3)] p-2.5 shadow-[0_20px_50px_-34px_rgba(11,29,50,0.3)]">
            <BeforeAfterSlider
              src="/images/engineering-excavator.webp"
              beforeSrc="/images/engineering-excavator-wireframe.webp"
              alt="Hydraulic excavator arm transitioning from CAD blueprint to finished machine"
              leftLabel="3D Model & Drafting"
              rightLabel="Verified Production Arm"
              className="!rounded-[8px]"
            />
          </RevealBlock>
          <p className="mt-8"><TextLink to="/data-conversion">Continue to Data Conversion</TextLink></p>
        </div>
      </section>

      <CTABand
        eyebrow="Design Support"
        title="Need design or checking engineers?"
        text="Add dedicated mechanical, electrical, or independent GD&T checking capacity to your program."
        primaryLabel="Discuss a project"
        primaryTo={primaryCta.to}
        secondaryLabel="Data Conversion"
        secondaryTo="/data-conversion"
      />
    </>
  )
}
