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

const OFFERINGS = [
  {
    title: 'Engineering Data Conversions',
    desc: 'Turn old 2D drawings, scans, PDFs and common file types into editable 3D models and linked drawings.',
    items: ['2D-to-3D parametric rebuild', 'Paper / TIFF / PDF digitization', 'Associative BOM & drawing updates'],
  },
  {
    title: 'Legacy Migration',
    desc: 'Move full assemblies and old CAD libraries from one CAD/PLM software to another without losing the design logic.',
    items: ['Cross-CAD platform migration', 'Design history and rules are kept', 'Ready to load into PLM'],
  },
  {
    title: 'Data Clean-up',
    desc: 'Fix duplicates, broken links, missing details and shape errors so your team works from one clean set of files.',
    items: ['Geometry healing & standardization', 'Layer, title-block & BOM cleanup', 'Duplicate & revision deduplication'],
  },
] as const

const SOURCES = ['2D Paper / PDF / TIFF', 'AutoCAD DWG / DXF', 'Legacy IGES / STEP', 'CATIA V4', 'Older CAD Versions'] as const
const TARGETS = ['CATIA V5 / 3DEXPERIENCE', 'Siemens NX', 'PTC Creo', 'SolidWorks', 'Teamcenter PLM'] as const

const WORKFLOW = [
  { label: 'Stage 01', title: 'Audit & Indexing', summary: 'List old drawings, part counts, CAD versions, size limits and target standards.' },
  { label: 'Stage 02', title: 'Parametric Rebuild', summary: 'Rebuild clean, editable 3D models that keep the design logic.' },
  { label: 'Stage 03', title: 'Validation & QA', summary: 'Compare, check weight and size, review GD&T and find parts that clash.' },
  { label: 'Stage 04', title: 'Clean Delivery', summary: 'Give you checked CAD models, 2D drawings, STEP files and parts list data.' },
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
        eyebrow="Engineering Services"
        title={<>Data Conversion</>}
        text={<>We turn old 2D drawings into 3D models and move assemblies between major CAD software, to make your work and communication easier.</>}
        image="industry-aerospace.webp"
        aside={
          <div className="overflow-hidden rounded-[6px] border border-white/15 bg-white/[0.06] p-2">
            <img src="/images/office-coimbatore-hall.webp" alt="Workstations at the SAN Coimbatore office" loading="lazy" className="aspect-video w-full object-cover rounded-[6px]" />
          </div>
        }
      >
        <Button variant="primary" to="/contact-us?type=engineering">Request conversion quote</Button>
        <Button to="/design-support" variant="glass">Design &amp; Support</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="Offerings"
            title="Update old engineering records"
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
            eyebrow="Migration Matrix"
            title="Moving files between CAD software"
            text="Select your current file type and target CAD/PLM system to see how the move works."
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
              <p className="mt-3 text-xs text-steel">Design features, GD&T and parts list checks included.</p>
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
            eyebrow="Quality Assurance"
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
                Turn, pull apart and check the 3D model in our viewer before release.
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
        title="Ready to turn old CAD files into digital models?"
        text="Tell us the number of drawings and the target CAD software to get a price."
        primaryLabel="Discuss a project"
        primaryTo={primaryCta.to}
        secondaryLabel="Heavy Machinery"
        secondaryTo="/heavy-machinery"
      />
    </>
  )
}
