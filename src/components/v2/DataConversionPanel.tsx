import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, FileSearch, Package, ShieldCheck, FolderInput } from 'lucide-react'
import { ConversionModels } from './ConversionModels'
import { SOURCES, TARGETS, WORKFLOW } from '../../content/engineeringDetails'

const ICONS = [FileSearch, Package, ShieldCheck, FolderInput]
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
          <ConversionModels />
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
