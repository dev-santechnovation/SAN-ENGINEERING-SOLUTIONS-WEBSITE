import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, FileSearch, Package, ShieldCheck, FolderInput } from 'lucide-react'
import { SOURCES, TARGETS, WORKFLOW } from '../../content/engineeringDetails'

const ICONS = [FileSearch, Package, ShieldCheck, FolderInput]
const HOLES = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ((i * 45 + 22.5) * Math.PI) / 180)

/** The old 2D drawing of a flange. */
function Drawing() {
  return (
    <svg viewBox="0 0 250 250" className="h-auto w-[46%] max-w-[240px]" fill="none" stroke="#7cc7ff" strokeWidth="1.5" aria-hidden="true">
      {[91, 50, 30].map((r) => <circle key={r} cx="115" cy="115" r={r} />)}
      <circle cx="115" cy="115" r="69" strokeDasharray="7 5" strokeWidth="1" />
      {HOLES.map((a) => <circle key={a} cx={115 + 69 * Math.cos(a)} cy={115 + 69 * Math.sin(a)} r="10" />)}
      <path d="M3 115H227M115 3V227" strokeDasharray="16 4 3 4" strokeWidth="1" />
      <path d="M150 80L200 14H234" />
      <path d="M24 115V226M206 115V226M24 220H206M32 216L24 220L32 224M198 216L206 220L198 224" strokeWidth="1.2" />
    </svg>
  )
}

/** The same flange as a 3D part. */
function Part() {
  return (
    <svg viewBox="0 0 230 190" className="h-auto w-[46%] max-w-[240px]" aria-hidden="true">
      <defs>
        <linearGradient id="dc-side" x1="0" x2="1">
          <stop offset="0" stopColor="#3f7fb8" /><stop offset=".3" stopColor="#d4efff" /><stop offset=".65" stopColor="#5f9bd0" /><stop offset="1" stopColor="#1f5a94" />
        </linearGradient>
        <linearGradient id="dc-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6f6ff" /><stop offset="1" stopColor="#6fa8da" />
        </linearGradient>
      </defs>
      <g transform="rotate(-12 115 95)" stroke="#d9f1ff" strokeWidth="1.2">
        <path d="M10 92V118A105 62 0 0 0 220 118V92Z" fill="url(#dc-side)" />
        <ellipse cx="115" cy="92" rx="105" ry="62" fill="url(#dc-top)" />
        {[[45, 76], [46, 117], [88, 140], [146, 140], [188, 117], [188, 70]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="11" ry="7" fill="#10365f" />
        ))}
        <path d="M58 58V90A57 34 0 0 0 172 90V58Z" fill="url(#dc-side)" />
        <ellipse cx="115" cy="58" rx="57" ry="34" fill="url(#dc-top)" />
        <ellipse cx="115" cy="58" rx="34" ry="20" fill="#10365f" />
      </g>
    </svg>
  )
}

function Formats({ tag, title, items }: { tag: string; title: string; items: readonly string[] }) {
  return (
    <div className="text-center lg:text-left">
      <p className="flex items-center justify-center gap-3 text-[13px] font-bold uppercase tracking-[.14em] text-cyan lg:justify-start">
        <span aria-hidden="true" className="h-[3px] w-6 bg-amber" />{tag}
      </p>
      <h3 className="mt-2 !text-2xl font-extrabold !text-white">{title}</h3>
      <ul className="mt-5 space-y-1.5 text-[16px] text-white/85">
        {items.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </div>
  )
}

/** Data conversion at a glance: old drawing to 3D part, the formats on each side and the four stages. */
export function DataConversionPanel() {
  const reduce = useReducedMotion()
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  })
  return (
    <>
      <motion.div {...rise(0)} className="on-navy relative mt-10 overflow-hidden rounded-[18px] bg-navy text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_90%_at_50%_100%,rgba(22,139,255,.38),transparent)]" />
        <div aria-hidden="true" className="absolute inset-0 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(55%_80%_at_50%_50%,#000,transparent)]" />
        <div className="relative grid items-center gap-10 px-6 py-10 lg:grid-cols-[1fr_2.3fr_1fr] lg:px-14">
          <Formats tag="From" title="Source formats" items={SOURCES} />
          <div className="flex items-center justify-center gap-3 lg:order-none">
            <Drawing />
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amber text-ink">
              <ArrowRight className="h-6 w-6" aria-hidden="true" />
            </span>
            <Part />
          </div>
          <Formats tag="To" title="Target platforms" items={TARGETS} />
        </div>
      </motion.div>

      <ol className="mt-9 flex flex-col items-center gap-5 sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between">
        {WORKFLOW.map((step, i) => {
          const Icon = ICONS[i]
          return (
            <motion.li key={step.title} {...rise(0.15 + i * 0.12)} className="group flex items-center gap-4 lg:flex-1 lg:last:flex-none">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[16px] bg-pale text-blue transition-colors duration-300 group-hover:bg-blue group-hover:text-white">
                <Icon className="h-8 w-8" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[13px] font-bold uppercase tracking-[.12em] text-blue">{step.label}</span>
                <span className="block text-lg font-bold text-ink">{step.title}</span>
              </span>
              {i < WORKFLOW.length - 1 && <ArrowRight className="mx-auto hidden h-6 w-6 text-steel/60 lg:block" aria-hidden="true" />}
            </motion.li>
          )
        })}
      </ol>
    </>
  )
}
