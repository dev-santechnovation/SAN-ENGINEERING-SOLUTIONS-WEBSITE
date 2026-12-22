import { useState } from 'react'
import { motion } from 'framer-motion'

const STAGES = [
  { name: 'Feasibility Analysis', detail: 'Technical viability, cost targets, risk & compliance evaluation.', color: 'from-blue to-indigo-500' },
  { name: 'Concept Development', detail: 'Architecture studies, industrial sketches & preliminary 3D concepts.', color: 'from-indigo-500 to-violet-500' },
  { name: 'Detailed Design', detail: 'Full parametric CAD modelling, assemblies, GD&T & manufacturing drawings.', color: 'from-violet-500 to-fuchsia-500' },
  { name: 'Design Optimization', detail: 'FEA, CFD, lightweighting, DFM/DFX & FMEA studies for peak performance.', color: 'from-sky-500 to-blue' },
  { name: 'Virtual Prototyping', detail: 'Multi-body dynamics, digital twin simulation & kinematic validation.', color: 'from-cyan-500 to-sky-500' },
  { name: 'Data Conversion', detail: '2D-to-3D CAD migration, legacy modernization & PLM vault ingestion.', color: 'from-teal-500 to-cyan-500' },
  { name: 'Technical Publication', detail: 'Service manuals, assembly SOPs, parts catalogs & interactive guides.', color: 'from-emerald-500 to-teal-500' },
]

/**
 * Interactive organic S-curve 7-stage product development pipeline
 * inspired by SAN brochure Page 4, with animated floating nodes.
 */
export function ProductPipeline() {
  const [active, setActive] = useState(0)

  return (
    <div className="relative space-y-4">
      {/* Vertical glowing backbone connector on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 top-6 hidden w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-blue via-sky-400 to-emerald-400 opacity-35 sm:block"
      />

      {STAGES.map((stage, i) => {
        const left = i % 2 === 0
        const on = i === active
        return (
          <motion.button
            key={stage.name}
            type="button"
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            initial={{ opacity: 0, x: left ? -26 : 26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: i * 0.06 }}
            className={`group relative flex w-full items-center gap-4 text-left sm:w-[78%] ${
              left ? 'sm:mr-auto sm:flex-row' : 'sm:ml-auto sm:flex-row-reverse sm:text-right'
            }`}
          >
            {/* Glowing orb number */}
            <span
              className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${stage.color} font-mono text-sm font-bold text-white shadow-[0_12px_28px_rgba(0,122,195,0.32)] transition-transform duration-300 ${
                on ? 'scale-115 ring-4 ring-sky-200' : 'group-hover:scale-105'
              }`}
            >
              0{i + 1}
            </span>

            {/* Sculpted pill body */}
            <span
              className={`block flex-1 px-6 py-4 transition-all duration-300 ${
                on
                  ? 'bg-gradient-to-r from-navy to-blue text-white shadow-[0_18px_40px_-10px_rgba(0,122,195,0.45)]'
                  : 'bg-white text-navy shadow-[0_12px_30px_-12px_rgba(23,75,151,0.16)] hover:shadow-[0_16px_36px_-12px_rgba(0,122,195,0.22)]'
              }`}
              style={{ borderRadius: left ? '28px 10px 28px 10px' : '10px 28px 10px 28px' }}
            >
              <span className="block text-base font-bold sm:text-lg">{stage.name}</span>
              <span className={`mt-0.5 block text-xs sm:text-sm ${on ? 'text-white/85' : 'text-steel'}`}>
                {stage.detail}
              </span>
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
