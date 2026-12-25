import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from './SectionHeading'

const STACK_CATEGORIES = [
  {
    id: 'cad',
    label: 'CAD & Modelling',
    heading: 'Multi-CAD design, routing & drafting platforms',
    summary:
      'We do design work and place engineers on the main mechanical and electrical CAD software used by car, aircraft and heavy machine makers.',
    tools: [
      { name: 'PTC Creo', scope: 'Casting, sheetmetal, hydraulics routing & wiring harness' },
      { name: 'CATIA V5 / 3DEXPERIENCE', scope: 'Interior/exterior trims, surfacing & harness' },
      { name: 'Siemens NX CAD', scope: 'Complex assemblies, BIW & detail engineering' },
      { name: 'SolidWorks', scope: '3D parametric modelling, tooling & production drawings' },
      { name: 'AutoCAD (DWG / DXF)', scope: '2D drafting & detail drawings' },
      { name: 'GD&T & MBD', scope: 'Model Based Definition, BOM & tolerance stack-up' },
      { name: 'Teamcenter PLM', scope: 'CAD data management, migration & vault readiness' },
      { name: 'Surface Modelling', scope: 'Trims, body panels & styled parts' },
      { name: 'Design Automation', scope: 'Templates & scripts for repeated CAD work' },
    ],
    ctaLabel: 'Explore Product Development',
    ctaTo: '/engineering-services#product-development',
  },
  {
    id: 'cae',
    label: 'CAE & Simulation',
    heading: 'Virtual validation, optimization & testing workflows',
    summary:
      'Engineering analysis that checks strength, heat and movement before a real sample is made.',
    tools: [
      { name: 'Linear & Non-Linear FEA', scope: 'Structural stress, load & fatigue validation' },
      { name: 'CFD & Fluid Flow', scope: 'Thermal management & fluid conveyance analysis' },
      { name: 'Thermal & Electromechanical', scope: 'Coupled multi-physics simulation studies' },
      { name: 'MBD & Kinematics', scope: 'Multi-body dynamics & motion clearance studies' },
      { name: 'DFM / DFX & FMEA', scope: 'Manufacturability, assembly & risk studies' },
      { name: 'VAVE Optimization', scope: 'Lightweighting, material & cost reduction' },
    ],
    ctaLabel: 'Explore Engineering Services',
    ctaTo: '/engineering-services',
  },
]

/**
 * Competitor-informed Software & Technical Platform Matrix
 * containing only verified tools/capabilities from SAN's own records.
 */
export function SoftwareStack({ bg = 'bg-white' }) {
  const reduce = useReducedMotion()
  const [activeId, setActiveId] = useState('cad')
  const current = STACK_CATEGORIES.find((c) => c.id === activeId) ?? STACK_CATEGORIES[0]

  return (
    <section className={`border-b border-rule ${bg} py-12 lg:py-16`}>
      <div className="wrap">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading
            eyebrow="CAD Software"
            title="CAD and CAE tools we work on"
            text="The design, simulation and CAD data tools our engineering team knows."
          />

          <div className="inline-flex flex-wrap rounded-[5px] border border-rule bg-slate-bg p-1" role="tablist" aria-label="Technical platform categories">
            {STACK_CATEGORIES.map((cat) => {
              const on = cat.id === activeId
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActiveId(cat.id)}
                  className={`relative rounded-[4px] px-4 py-2 text-[15px] font-bold transition-colors ${
                    on ? 'text-white' : 'text-steel hover:text-ink'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="software-stack-tab"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-[4px] bg-navy"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-7 rounded-[6px] border border-rule bg-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-8 p-6 lg:grid-cols-12 lg:p-8"
            >
              <div className="flex flex-col justify-between lg:col-span-4">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber">
                    {current.label}
                  </p>
                  <h3 className="mt-2 text-[22px] font-bold text-ink">{current.heading}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-steel">{current.summary}</p>
                </div>
                <Link
                  to={current.ctaTo}
                  className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-blue transition-colors hover:text-navy"
                >
                  {current.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                {current.tools.map((tool) => (
                  <li
                    key={tool.name}
                    className="flex flex-col rounded-[5px] border border-rule bg-slate-bg p-4 transition-colors hover:border-blue hover:bg-white"
                  >
                    <p className="flex items-center gap-2 text-[15.5px] font-bold text-ink">
                      <Check className="h-4 w-4 shrink-0 text-blue" />
                      {tool.name}
                    </p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-steel">{tool.scope}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}
