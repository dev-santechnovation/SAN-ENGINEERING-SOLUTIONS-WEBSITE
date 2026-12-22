import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { ProcessTimeline } from '../components/ui/ProcessTimeline'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import { primaryCta } from '../content/site'
import { Button, TextLink } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { AssemblyScene3D } from '../components/three/AssemblyScene3D'
import { BeforeAfterSlider } from '../components/fx/BeforeAfterSlider'

const OFFERINGS = [
  {
    title: 'Engineering Data Conversions',
    desc: 'Convert 2D legacy prints, scans, PDFs, and neutral files into editable, constrained 3D parametric models and associative drawings.',
    items: ['2D-to-3D parametric rebuild', 'Paper / TIFF / PDF digitization', 'Associative BOM & drawing updates'],
  },
  {
    title: 'Legacy Migration',
    desc: 'Move complete assemblies, design trees, and historical CAD libraries cleanly from one CAD/PLM platform to another without losing design intent.',
    items: ['Cross-CAD platform migration', 'Feature history & constraint retention', 'PLM vault ingestion readiness'],
  },
  {
    title: 'Data Clean-up',
    desc: 'Resolve duplicates, broken links, missing metadata, non-standard layers, and geometry errors so teams work from one clean source of truth.',
    items: ['Geometry healing & standardization', 'Layer, title-block & BOM cleanup', 'Duplicate & revision deduplication'],
  },
] as const

const SOURCES = ['2D Paper / PDF / TIFF', 'AutoCAD DWG / DXF', 'Legacy IGES / STEP', 'CATIA V4', 'Older CAD Versions'] as const
const TARGETS = ['CATIA V5 / 3DEXPERIENCE', 'Siemens NX', 'PTC Creo', 'SolidWorks', 'Teamcenter PLM'] as const

const WORKFLOW = [
  { label: 'Stage 01', title: 'Audit & Indexing', summary: 'Catalog legacy prints, part counts, CAD versions, tolerances, and target standards.' },
  { label: 'Stage 02', title: 'Parametric Rebuild', summary: 'Reconstruct clean, editable 3D solid/surface models with proper design intent.' },
  { label: 'Stage 03', title: 'Validation & QA', summary: 'Overlay checks, mass-property comparison, GD&T audit, and interference validation.' },
  { label: 'Stage 04', title: 'Clean Delivery', summary: 'Deliver validated native CAD models, 2D drawings, STEP files, and BOM metadata.' },
] as const

export default function DataConversion() {
  usePageMeta('dataConversion')
  const [srcIdx, setSrcIdx] = useState(0)
  const [tgtIdx, setTgtIdx] = useState(0)

  return (
    <>
      <PageHero
        variant="wire" accent="#00d4ff"
        crumb="Data Conversion"
        trail={{ label: 'Services', to: '/engineering-services' }}
        eyebrow="Engineering Services"
        title={<>Data Conversion</>}
        text={<>To streamline internal operations and communications, SAN Engineering Solutions converts 2D legacy prints into 3D parametric models and migrates assemblies across major CAD platforms.</>}
        image="industry-aerospace.webp"
        aside={
          <div className="overflow-hidden rounded-[6px] border border-white/15 bg-white/[0.06] p-2">
            <BeforeAfterSlider
              src="/images/hero-drawing-to-machine.webp"
              beforeSrc="/images/hero-drawing-to-machine-wireframe.webp"
              alt="Legacy 2D CAD drawing converting to a parametric 3D assembly"
              leftLabel="Legacy 2D Print"
              rightLabel="3D Parametric Model"
              className="!rounded-[6px]"
            />
          </div>
        }
      >
        <Button variant="primary" to="/contact-us?type=engineering">Request conversion quote</Button>
        <Button to="/design-support" variant="glass">Design &amp; Support</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="01 / Offerings"
            title="Modernize legacy engineering archives"
          />
          <MotionList className="mt-10 grid gap-6 lg:grid-cols-3">
            {OFFERINGS.map((o, i) => (
              <MotionItem key={o.title} className="rounded-[6px] border border-rule bg-slate-bg p-6">
                <span className="font-mono text-xs font-semibold text-blue">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-bold text-ink">{o.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{o.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-rule pt-4 text-sm text-ink">
                  {o.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                      {item}
                    </li>
                  ))}
                </ul>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="02 / Migration Matrix"
            title="Cross-platform CAD conversion path"
            text="Select your source format and target CAD/PLM system to preview a migration path."
          />
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-steel">Source Format</p>
              {SOURCES.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSrcIdx(i)}
                  className={`block w-full rounded-[8px] border px-4 py-3 text-left text-sm font-semibold transition ${
                    srcIdx === i ? 'border-navy bg-navy text-white' : 'border-rule bg-white text-ink hover:border-blue'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex flex-col items-center justify-center rounded-[6px] border border-blue/25 bg-pale p-8 text-center lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue">Selected Migration</p>
              <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-base font-bold text-ink">
                <span>{SOURCES[srcIdx]}</span>
                <ArrowRight className="h-4 w-4 text-blue" />
                <span className="text-blue">{TARGETS[tgtIdx]}</span>
              </p>
              <p className="mt-3 text-xs text-steel">Full feature intent, GD&amp;T &amp; BOM validation included.</p>
            </div>
            <div className="space-y-2 lg:col-span-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-steel">Target Platform</p>
              {TARGETS.map((t, i) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTgtIdx(i)}
                  className={`block w-full rounded-[8px] border px-4 py-3 text-left text-sm font-semibold transition ${
                    tgtIdx === i ? 'border-blue bg-blue text-white' : 'border-rule bg-white text-ink hover:border-blue'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="draft-grid border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="03 / Quality Assurance"
            title="Accurate conversion workflow"
          />
          <div className="mt-10">
            <ProcessTimeline interactive={false} columns={4} steps={WORKFLOW} />
          </div>

          <RevealBlock className="mt-14 grid items-center gap-10 rounded-[6px] border border-rule bg-slate-bg p-5 lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-5">
              <p className="eyebrow">Validation Preview</p>
              <h3 className="mt-2 text-2xl font-bold text-ink">Inspect migrated 3D assemblies</h3>
              <p className="mt-3 text-sm text-steel">
                Orbit, explode, and verify wireframe topology inside our live CAD assembly viewport before release.
              </p>
              <p className="mt-6"><TextLink to="/heavy-machinery">Explore Heavy Machinery</TextLink></p>
            </div>
            <div className="lg:col-span-7">
              <AssemblyScene3D className="w-full !rounded-[6px] !border-rule !shadow-none" />
            </div>
          </RevealBlock>
        </div>
      </section>

      <CTABand
        eyebrow="Legacy Migration"
        title="Ready to digitize legacy CAD archives?"
        text="Send a sample drawing count and target CAD platform for a structured migration quote."
        primaryLabel="Discuss a project"
        primaryTo={primaryCta.to}
        secondaryLabel="Heavy Machinery"
        secondaryTo="/heavy-machinery"
      />
    </>
  )
}
