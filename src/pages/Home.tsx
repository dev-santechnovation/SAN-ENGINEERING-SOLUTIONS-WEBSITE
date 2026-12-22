import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Layers, Cpu, Wrench, Compass } from 'lucide-react'
import {
  sanGroupTimeline,
  milestonesByYear,
  clientDeployments,
  allClientNames,
  engineeringValueChain,
  odcCaseStudy,
  allIndustries,
  recruitmentPhases,
  slaAndTerms,
} from '../content/sanData'
import { engineering } from '../content/engineering'
import { company, primaryCta } from '../content/site'
import { Button, TextLink } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { AssemblyScene3D } from '../components/three/AssemblyScene3D'
import { BeforeAfterSlider } from '../components/fx/BeforeAfterSlider'
import { HomeHero } from '../components/ui/HomeHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { ImageCard } from '../components/ui/ImageCard'
import { ProcessTimeline } from '../components/ui/ProcessTimeline'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import { MarqueeStrip } from '../components/ui/MarqueeStrip'
import { BuyerPathways } from '../components/ui/BuyerPathways'
import { SoftwareStack } from '../components/ui/SoftwareStack'
import { useSiteContent } from '../lib/siteContent'
import { ClientLogo } from '../components/ui/ClientLogo'
import { IndustryQuickModal } from '../components/ui/IndustryQuickModal'
import { TiltCard } from '../components/ui/TiltCard'
import { RadialGauge } from '../components/ui/RadialGauge'
import { DraftingDecor } from '../components/ui/DraftingDecor'
import { CompanyTimeline } from '../components/ui/CompanyTimeline'
import type { ExpandedIndustry } from '../content/sanData'

const DIVISIONS = [
  {
    title: 'Engineering Services',
    text: 'New product development, design support, reverse engineering, cost reduction, legacy CAD conversions, and PLM across mobility, aerospace, and heavy machinery.',
    meta: '01 / Engineering',
    img: 'home-cad-workstation.webp',
    alt: 'Engineer working on CAD assemblies at a dual-monitor workstation',
    to: '/engineering-services',
  },
  {
    title: 'Workforce Solutions',
    text: 'Permanent, contract, contract-to-hire, offshore development teams, and RPO backed by 150+ recruiters and 3.2 lakh+ candidate profiles across India.',
    meta: '02 / Staffing',
    img: 'staffing-shop-floor.webp',
    alt: 'Engineers inspecting a precision machined turbine component',
    to: '/staffing-solutions',
  },
  {
    title: 'Training & Development',
    text: 'Certified, industry-oriented programs pulling talent from NAAC-accredited institutions and preparing engineers across CAD, VLSI, embedded, and full-stack software.',
    meta: '03 / Training',
    img: 'training-workstations.webp',
    alt: 'Engineering trainees at CAD workstations',
    to: '/training-services',
  },
] as const

const PRODUCT_DEV_HIGHLIGHTS = [
  {
    icon: Compass,
    title: 'Concept & Theme Development',
    text: 'Criteria definition, feasibility studies, architecture layouts, and packaging design.',
  },
  {
    icon: Layers,
    title: 'Multi-CAD & Detail Engineering',
    text: 'Parametric 3D assemblies, drawings, BOMs, and GD&T across CATIA, NX, Creo & SolidWorks.',
  },
  {
    icon: Cpu,
    title: 'CAE Analysis & Validation',
    text: 'Structural FEA, CFD, thermal coupling, multi-body dynamics, and fatigue validation.',
  },
  {
    icon: Wrench,
    title: 'Reverse Engineering & VAVE',
    text: 'Legacy reconstruction, lightweighting, cost reduction, and launch-readiness support.',
  },
] as const

const INDUSTRY_FILTERS = [
  { id: 'all', label: 'All (13)' },
  { id: 'mobility', label: 'Mobility & Aero' },
  { id: 'heavy-energy', label: 'Heavy, Energy & Defence' },
  { id: 'tech-infra', label: 'IT, Civil & Embedded' },
] as const

export default function Home() {
  const { testimonials } = useSiteContent()
  usePageMeta('home')
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState<'all' | 'engineering' | 'it-global'>('all')
  const [indGroup, setIndGroup] = useState<'all' | 'mobility' | 'heavy-energy' | 'tech-infra'>('all')
  const [activePhase, setActivePhase] = useState(0)
  const [quickIndustry, setQuickIndustry] = useState<ExpandedIndustry | null>(null)

  const filteredDeployments =
    filter === 'all' ? clientDeployments : clientDeployments.filter((c) => c.sector === filter)
  const shownIndustries =
    indGroup === 'all' ? allIndustries : allIndustries.filter((i) => i.group === indGroup)
  const currentPhase = recruitmentPhases[activePhase]

  return (
    <>
      {/* 1. Corporate Hero + KPI Row + Cobalt Capability Ticker */}
      <HomeHero />

      {/* 1b. Three-Buyer B2B Pathways (R&D Leads / HR Hiring / Graduates & Corporates) */}
      <BuyerPathways />

      {/* 2. Three Core Divisions (White) */}
      <section id="services" className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Core Divisions"
              title="One partner for engineering, talent and training"
              text="Integrated CAD/CAM/CAE execution, specialized technical workforce deployment, and certified industry-ready training programs."
            />
            <TextLink to="/about-us">About SAN Group</TextLink>
          </div>

          <MotionList className="mt-8 grid gap-6 lg:grid-cols-3">
            {DIVISIONS.map((d) => (
              <MotionItem key={d.to}>
                <TiltCard maxTilt={6}>
                  <ImageCard
                    to={d.to}
                    image={d.img}
                    alt={d.alt}
                    meta={d.meta}
                    title={d.title}
                    text={d.text}
                    ratio="aspect-[16/10]"
                  />
                </TiltCard>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      {/* 3. Product Development Split (Cool Steel) */}
      <section className="draft-grid border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <RevealBlock direction="left" className="lg:col-span-6">
            <SectionHeading
              eyebrow="Product Development"
              title="From concept sketch to production release"
              text="Our design teams work side-by-side with client OEMs from early theme development through CAD detailing, CAE validation, dimensional management, and launch support."
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PRODUCT_DEV_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-[5px] border border-rule bg-white p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-blue text-white">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-bold leading-snug text-ink">{item.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-snug text-steel">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3.5">
              <Button to="/product-development" variant="primary">
                Product Development
              </Button>
              <Button to="/design-support" variant="outline">
                Design &amp; Support
              </Button>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden rounded-[6px] border border-rule bg-white p-2 shadow-[0_18px_40px_-28px_rgba(11,31,58,0.3)]">
              <BeforeAfterSlider
                src="/images/engineering-excavator.webp"
                beforeSrc="/images/engineering-excavator-wireframe.webp"
                alt="Hydraulic excavator arm transitioning from CAD drawing to finished machine"
                leftLabel="2D / 3D CAD Blueprint"
                rightLabel="Finished Assembly"
                aspect="16 / 10"
                className="!rounded-[4px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-2.5 text-[13px] font-medium text-steel">
                <span>Drag handle to compare wireframe vs finished machine</span>
                <Link to="/data-conversion" className="font-bold text-blue hover:text-navy">
                  Data Conversion →
                </Link>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 4. Engineering Value Chain (White — Crisp Ruled Grid) */}
      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Engineering Capabilities"
              title="End-to-end engineering value chain"
              text="Spanning mechanical design, embedded systems, digitization, system integration, simulation, manufacturing engineering, and technical publication."
            />
            <TextLink to="/engineering-services">All engineering services</TextLink>
          </div>

          <MotionList className="mt-8 grid gap-px overflow-hidden rounded-[6px] border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {engineeringValueChain.map((v, i) => (
              <MotionItem
                key={v.name}
                className="flex flex-col bg-white p-6 transition-colors hover:bg-slate-bg"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-blue">0{i + 1}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-steel">
                    {v.phase}
                  </span>
                </div>
                <h3 className="mt-2.5 text-[18px] font-bold text-ink">{v.name}</h3>
                <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-steel">{v.detail}</p>
              </MotionItem>
            ))}
            <MotionItem className="flex flex-col justify-between bg-navy p-6 text-white">
              <div>
                <span className="font-mono text-xs font-bold text-amber">08 / 3D</span>
                <h3 className="mt-2.5 text-[19px] font-bold !text-white">Interactive CAD Review</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/80">
                  Orbit, explode, and switch solid vs wireframe modes in our browser assembly viewport.
                </p>
              </div>
              <Link
                to="/heavy-machinery"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-cyan hover:text-white"
              >
                Inspect 3D assembly
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MotionItem>
          </MotionList>
        </div>
      </section>

      {/* 4b. Verified CAD / CAE / Embedded / PLM & SAP Platform Matrix */}
      <SoftwareStack bg="bg-white/68" />

      {/* 5. Engineering Process Timeline + 3D Assembly Viewport (Cool Steel) */}
      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="Process Timeline"
            title={engineering.process.heading}
            text="Seven disciplined engineering gates from initial feasibility through validated technical publication."
          />

          <div className="mt-8">
            <ProcessTimeline
              interactive={false}
              steps={[
                { label: 'Gate 01', title: 'Feasibility Analysis', summary: 'Criteria definition, packaging envelope & benchmark study.' },
                { label: 'Gate 02', title: 'Concept Development', summary: 'Architecture alternatives, layouts & theme review.' },
                { label: 'Gate 03', title: 'Detailed Design', summary: 'Parametric 3D CAD assemblies, DFM/DFX & BOMs.' },
                { label: 'Gate 04', title: 'Design Optimization', summary: 'FEA, thermal, CFD & VAVE cost/mass reduction.' },
                { label: 'Gate 05', title: 'Virtual Prototyping', summary: 'Interference checks, MBD kinematics & stack-ups.' },
                { label: 'Gate 06', title: 'Data Conversion', summary: '2D-to-3D migration, GD&T drawings & PLM prep.' },
                { label: 'Gate 07', title: 'Technical Publication', summary: 'Exploded manuals, catalogs & service SOPs.' },
              ]}
            />
          </div>

          <RevealBlock className="mt-8 grid items-center gap-6 rounded-[6px] border border-rule bg-white p-5 lg:grid-cols-12 lg:p-7">
            <div className="lg:col-span-5">
              <p className="eyebrow">Interactive CAD Showcase</p>
              <h3 className="mt-2 text-[24px] font-bold text-ink">Inspect mechanical drivetrain assemblies</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-steel">
                Drag to orbit 360°, scrub the explode slider, and toggle solid versus wireframe views right inside the browser.
              </p>
              <ul className="mt-4 space-y-2 text-[14.5px] font-medium text-ink">
                <li className="flex items-center gap-2.5"><CheckCircle2 className="h-4.5 w-4.5 text-blue" /> CATIA V5 / 3DEXPERIENCE &amp; Siemens NX</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 className="h-4.5 w-4.5 text-blue" /> PTC Creo &amp; SolidWorks native assemblies</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 className="h-4.5 w-4.5 text-blue" /> GD&amp;T verification &amp; interference validation</li>
              </ul>
            </div>
            <div className="overflow-hidden rounded-[5px] lg:col-span-7">
              <AssemblyScene3D className="w-full !rounded-[5px] !border-rule !shadow-none" />
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 6. Featured Case Study — CNHi ODC (Ambient Background Video Band) */}
      <section className="on-navy relative isolate overflow-hidden bg-navy py-12 text-white lg:py-16">
        {!reduce && (
          <video
            src="/videos/san-heavy-energy.mp4"
            poster="/images/industry-mining-and-construction.webp"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="absolute inset-0 -z-30 h-full w-full object-cover opacity-22"
          />
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-r from-navy/95 via-navy/88 to-navy/80" />
        <div aria-hidden="true" className="blueprint-overlay absolute inset-0 -z-10 opacity-24" />
        {!reduce && (
          <DraftingDecor className="absolute -bottom-24 -left-24 -z-10 hidden h-[360px] w-[360px] lg:block" />
        )}
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <RevealBlock direction="left" className="lg:col-span-5">
            <SectionHeading
              dark
              eyebrow="Featured Case Study"
              title={odcCaseStudy.client}
              text={odcCaseStudy.summary}
            />
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ClientLogo name="CNH Industrial" variant="badge" />
              <ClientLogo name="Caresoft Global" variant="badge" />
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-white/78">{odcCaseStudy.npdNote}</p>

            {/* Animated radial KPI gauges */}
            <div className="mt-6 flex flex-wrap gap-6 border-t border-white/15 pt-5">
              <RadialGauge value={odcCaseStudy.totalResources} max={100} label="Engineers" size={94} dark />
              <RadialGauge value={odcCaseStudy.teams.length} max={10} label="Teams" size={94} dark />
              <RadialGauge value={odcCaseStudy.regions.length} max={3} label="Regions" size={94} dark />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {odcCaseStudy.regions.map((r) => (
                <div key={r.region} className="border-l-2 border-amber pl-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan">{r.region}</p>
                  <p className="mt-1 text-[14.5px] font-medium text-white">{r.sites.join(' · ')}</p>
                </div>
              ))}
            </div>
          </RevealBlock>

          <div className="rounded-[6px] border border-white/15 bg-midnight/60 p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
              <h3 className="text-lg font-bold !text-white">ODC Team Composition</h3>
              <span className="num font-mono text-sm font-bold text-amber">
                {odcCaseStudy.totalResources} resources total
              </span>
            </div>
            <ul className="divide-y divide-white/10">
              {odcCaseStudy.teams.map((t, i) => {
                const widthPct = Math.round((t.count / 30) * 100)
                return (
                  <li key={t.name} className="py-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[14.5px] font-semibold text-white">{t.name}</span>
                      <span className="num shrink-0 font-mono text-xs font-bold text-cyan">
                        {t.count} engineers
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden bg-white/12">
                      <motion.div
                        className="h-full bg-blue"
                        initial={reduce ? { width: `${widthPct}%` } : { width: 0 }}
                        whileInView={{ width: `${widthPct}%` }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-white/68">{t.scope}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Client Deployment Record Table (White) */}
      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Client Deployments"
              title="Proven delivery record since 2017"
              text="Third-party (TP) and full-time (FT) candidate deployments across tier-1 engineering and technology organizations."
            />
            <div className="inline-flex flex-wrap rounded-[5px] border border-rule bg-slate-bg p-1 text-[13.5px] font-bold">
              {(
                [
                  ['all', `All (${clientDeployments.length})`],
                  ['engineering', 'Engineering & OEM'],
                  ['it-global', 'IT & Global'],
                ] as const
              ).map(([id, label]) => {
                const active = filter === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilter(id)}
                    className={`relative rounded-[4px] px-4 py-2 transition-colors ${
                      active ? 'text-white' : 'text-steel hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="deploy-filter-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 rounded-[4px] bg-blue"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <RevealBlock className="table-scroll mt-6 overflow-hidden rounded-[6px] border border-rule bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-[15px]">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Client Organization</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Supporting Since</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-semibold">TP Candidates</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-semibold">FT Candidates</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {filteredDeployments.map((row) => (
                  <tr key={row.client} className="transition-colors hover:bg-pale/50">
                    <td className="px-5 py-2.5 font-semibold text-ink">
                      <ClientLogo name={row.client} variant="inline" />
                    </td>
                    <td className="num px-5 py-3 text-steel">{row.since}</td>
                    <td className="num px-5 py-3 text-right font-semibold text-blue">{row.tp}</td>
                    <td className="num px-5 py-3 text-right font-bold text-ink">{row.ft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </RevealBlock>
          <p className="mt-2.5 text-xs text-steel">
            Figures from SAN Engineering Solutions records (minor variations exist across earlier presentation decks).
          </p>
        </div>
      </section>

      {/* 8. Industries We Serve (Cool Steel) */}
      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Industries Served"
              title="Thirteen sectors powered by domain specialists"
              text="Engineering delivery and specialized technical staffing across mobility, heavy machinery, energy, defence, IT, and embedded systems."
            />
            <TextLink to="/industries">Explore industry explorer</TextLink>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter industries">
            {INDUSTRY_FILTERS.map((f) => {
              const active = indGroup === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIndGroup(f.id)}
                  className={`relative rounded-[4px] border px-4 py-2 text-[12.5px] font-bold uppercase tracking-wider transition-colors ${
                    active ? 'border-blue text-white' : 'border-rule bg-white text-steel hover:border-blue hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-ind-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-[3px] bg-blue"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shownIndustries.map((ind) => (
              <motion.div
                key={ind.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard maxTilt={8}>
                  <ImageCard
                    onClick={() => setQuickIndustry(ind)}
                    image={ind.image}
                    alt={`${ind.name} engineering`}
                    title={ind.name}
                    meta={ind.skills.slice(0, 2).join(' · ')}
                    ratio="aspect-[4/3]"
                    overlay
                  />
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Recruitment Workflow & SLA (White) */}
      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Talent Process"
              title="Structured four-phase recruitment workflow"
              text="From job-description intake and AI-assisted sourcing to technical SME vetting and onboarding follow-through."
            />
            <TextLink to="/staffing-solutions">Workforce Solutions</TextLink>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col border-t border-rule lg:col-span-5">
              {recruitmentPhases.map((p, i) => {
                const on = i === activePhase
                return (
                  <button
                    key={p.phase}
                    type="button"
                    onClick={() => setActivePhase(i)}
                    className={`border-b border-rule py-4 text-left transition-colors ${
                      on ? 'border-l-4 border-l-amber bg-slate-bg pl-5 pr-4' : 'px-3 hover:bg-slate-bg/60'
                    }`}
                  >
                    <span className={`font-mono text-xs font-bold uppercase ${on ? 'text-amber' : 'text-blue'}`}>
                      {p.phase}
                    </span>
                    <span className="mt-0.5 block text-[16.5px] font-bold text-ink">{p.title}</span>
                  </button>
                )
              })}
            </div>

            <div className="rounded-[6px] border border-rule border-t-4 border-t-blue bg-slate-bg p-6 lg:col-span-7 lg:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhase.phase}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-mono text-xs font-bold uppercase text-amber">{currentPhase.phase}</p>
                  <h3 className="mt-1.5 text-[24px] font-bold text-ink">{currentPhase.title}</h3>
                  <p className="mt-2.5 text-[15.5px] leading-relaxed text-steel">{currentPhase.summary}</p>
                  <ul className="mt-5 grid gap-2.5 border-t border-rule pt-5 sm:grid-cols-2">
                    {currentPhase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 rounded-[4px] border border-rule bg-white px-4 py-3 text-[14px] font-medium text-ink">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-blue" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <MotionList className="mt-6 grid gap-px overflow-hidden rounded-[6px] border border-rule bg-rule sm:grid-cols-3">
            {slaAndTerms.tat.map((t) => (
              <MotionItem key={t.level} className="bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-blue">{t.level} Skill Set TAT</p>
                <p className="num mt-1 font-display text-[28px] font-extrabold text-navy">{t.time}</p>
                <p className="mt-1 text-[13.5px] text-steel">{t.note}</p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      {/* 10. Company Journey Timeline (Cool Steel) */}
      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="Our Journey"
            title="Built steadily since 2017"
            text="Growing from engineering services into a multi-entity engineering, embedded technology, civil design, and workforce group."
          />

          <MotionList className="mt-8 grid gap-5 md:grid-cols-3">
            {sanGroupTimeline.map((item) => (
              <MotionItem
                key={item.year}
                className="rounded-[6px] border border-rule border-t-4 border-t-navy bg-white p-5 transition-colors hover:border-t-blue"
              >
                <p className="num font-mono text-sm font-bold text-amber">{item.year}</p>
                <h3 className="mt-2 text-[19px] font-bold text-ink">{item.name}</h3>
                <p className="mt-2 text-[14.5px] font-semibold text-ink">{item.summary}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-steel">{item.detail}</p>
              </MotionItem>
            ))}
          </MotionList>

          <div className="mt-10 border-t border-rule pt-8">
            <p className="eyebrow mb-3">Partnership Milestones — Select a year</p>
            <CompanyTimeline milestones={milestonesByYear} />
          </div>
        </div>
      </section>

      {/* 11. Partner & Client Showcase Marquee (White) */}
      <section className="border-b border-rule bg-white/68 py-12 lg:py-14">
        <div className="wrap mb-6">
          <SectionHeading
            eyebrow="Clients &amp; Partners"
            title="Organizations we have supported"
            text="Trusted by automotive OEMs, engineering R&amp;D centres, heavy machinery manufacturers, and global IT enterprises."
          />
        </div>
        <div className="space-y-3.5">
          <MarqueeStrip items={allClientNames.slice(0, 12)} variant="clients" />
          <MarqueeStrip items={allClientNames.slice(12)} variant="clients" reverse />
        </div>
      </section>

      {/* 12. Consultation CTA */}
      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading eyebrow="Client feedback" title="What our clients say" />
          <MotionList className="mt-8 grid gap-5 md:grid-cols-2">
            {testimonials.map((t) => (
              <MotionItem key={t.by} className="card-lift rounded-[6px] border border-rule border-t-4 border-t-orange bg-white p-6">
                <blockquote className="text-ink">“{t.quote}”</blockquote>
                <p className="mt-4 text-sm font-semibold text-blue">{t.by}</p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <CTABand
        eyebrow="Consultation"
        title="Discuss your engineering, workforce, or training requirement"
        text="Speak directly with our delivery and recruitment teams across Perundurai and Coimbatore."
        primaryLabel="Discuss Your Project"
        primaryTo={primaryCta.to}
        secondaryLabel={company.email}
        secondaryHref={`mailto:${company.email}`}
      />

      <IndustryQuickModal industry={quickIndustry} onClose={() => setQuickIndustry(null)} />
    </>
  )
}
