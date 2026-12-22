import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wrench, Cpu, Bot, GitMerge, ShieldCheck, Factory, FileText, ArrowRight } from 'lucide-react'

const NODES = [
  {
    id: 'mechanical',
    title: 'Mechanical Engineering',
    side: 'bottom' as const,
    icon: Wrench,
    desc: 'Concept design, 3D CAD modelling & detailing, sheet metal, plastics, GD&T, and stack-up analysis.',
  },
  {
    id: 'embedded',
    title: 'Embedded SW & HW',
    side: 'top' as const,
    icon: Cpu,
    desc: 'Firmware development, hardware engineering, PCB & electronics, ADAS, AUTOSAR, and mobile apps.',
  },
  {
    id: 'digitization',
    title: 'Digitization & Automation',
    side: 'bottom' as const,
    icon: Bot,
    desc: 'Design automation, IoT analytics, AI, advanced analytics, and smart factory workflows.',
  },
  {
    id: 'integration',
    title: 'System Integration',
    side: 'top' as const,
    icon: GitMerge,
    desc: 'Harness layout design, mechanical/electrical routing, plumbing & tubing, and validation.',
  },
  {
    id: 'test',
    title: 'Test Solutions',
    side: 'bottom' as const,
    icon: ShieldCheck,
    desc: 'Linear & non-linear FEA, CFD, thermal coupled analysis, multi-body dynamics, and simulators.',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing Engineering',
    side: 'top' as const,
    icon: Factory,
    desc: 'Virtual manufacturing, facility layout, tool & mold design, NC/CNC programming, and SCM.',
  },
  {
    id: 'techpub',
    title: 'Technical Publication',
    side: 'bottom' as const,
    icon: FileText,
    desc: 'Legacy data conversion, illustrated parts catalogues, service manuals, and lifecycle documentation.',
  },
]

/**
 * Animated Engineering Value Chain diagram inspired by SAN brochure Page 3:
 * Design → Development → Lifecycle with 7 interactive branching capabilities.
 */
export function ValueChainFlow() {
  const [active, setActive] = useState(NODES[0].id)
  const current = NODES.find((n) => n.id === active) ?? NODES[0]

  return (
    <div className="relative">
      {/* Desktop glowing horizontal highway */}
      <div className="hidden lg:block">
        <div className="relative py-16">
          {/* Glowing central arrow spine */}
          <div className="absolute left-0 right-10 top-1/2 h-3 -translate-y-1/2 overflow-hidden rounded-full bg-gradient-to-r from-navy via-blue to-sky-400 shadow-[0_0_28px_rgba(0,122,195,0.45)]">
            <motion.div
              animate={{ x: ['-30%', '130%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />
          </div>
          <ArrowRight className="absolute right-0 top-1/2 h-10 w-10 -translate-y-1/2 text-sky-400" />

          {/* Top & bottom staggered interactive nodes */}
          <div className="relative z-10 grid grid-cols-7 gap-3">
            {NODES.map((n, i) => {
              const Icon = n.icon
              const isTop = n.side === 'top'
              const on = n.id === active
              return (
                <div
                  key={n.id}
                  className={`flex flex-col items-center ${isTop ? 'justify-start pb-28' : 'justify-end pt-28'}`}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActive(n.id)}
                    onClick={() => setActive(n.id)}
                    className={`group relative flex flex-col items-center text-center transition-all duration-300 ${
                      on ? 'scale-105' : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    {/* Curved connector stem */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 w-[3px] -translate-x-1/2 rounded-full transition-colors ${
                        on ? 'bg-sky-300' : 'bg-blue/45'
                      } ${isTop ? 'top-full h-12' : 'bottom-full h-12'}`}
                    />
                    <span
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 ${
                        on
                          ? 'bg-gradient-to-br from-blue to-sky-400 text-white shadow-[0_0_32px_rgba(56,189,248,0.75)]'
                          : 'bg-white/10 text-sky-200 backdrop-blur-md group-hover:bg-white/20'
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className={`mt-3 text-xs font-bold leading-tight tracking-wide ${on ? 'text-sky-200' : 'text-white/80'}`}>
                      <span className="mr-1 font-mono opacity-60">0{i + 1}</span>
                      {n.title}
                    </span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mobile / tablet interactive pill selector */}
      <div className="mb-6 flex flex-wrap gap-2.5 lg:hidden">
        {NODES.map((n, i) => {
          const Icon = n.icon
          const on = n.id === active
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => setActive(n.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all ${
                on ? 'bg-gradient-to-r from-blue to-sky-400 text-white shadow-lg' : 'bg-white/10 text-white/80'
              }`}
            >
              <Icon className="h-4 w-4" />
              0{i + 1} · {n.title}
            </button>
          )
        })}
      </div>

      {/* Live animated detail bar + Design / Development / Lifecycle badges */}
      <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-white/[0.07] p-7 backdrop-blur-xl md:flex-row md:items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Active Capability</p>
            <h3 className="mt-1 text-2xl font-bold text-white">{current.title}</h3>
            <p className="mt-2 text-white/80">{current.desc}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex shrink-0 flex-wrap gap-2.5">
          {['Design', 'Development', 'Lifecycle'].map((stage) => (
            <span
              key={stage}
              className="inline-flex items-center gap-2 rounded-full bg-navy/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-sky-200 ring-1 ring-sky-400/35"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
              {stage}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
