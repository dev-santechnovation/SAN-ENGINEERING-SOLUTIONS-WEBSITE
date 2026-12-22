import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { staffingModels } from '../../content/sanData'
import { training } from '../../content/training'
import { useGsap } from '../../motion/useGsap'
import { SplitReveal } from '../../motion/components/SplitReveal'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'

/** Interactive staffing model comparison: choose up to three of the six models and read them side by side. */
export function StaffingCompare() {
  const [sel, setSel] = useState<string[]>(['permanent', 'contract', 'c2h'])
  const reduce = useReducedMotion()
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? (s.length > 1 ? s.filter((x) => x !== id) : s) : s.length >= 3 ? [...s.slice(1), id] : [...s, id]))
  const chosen = staffingModels.filter((m) => sel.includes(m.id))
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose up to three engagement models to compare">
        {staffingModels.map((m) => {
          const on = sel.includes(m.id)
          return (
            <button key={m.id} type="button" aria-pressed={on} onClick={() => toggle(m.id)} className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm font-bold transition-colors ${on ? 'border-navy bg-navy text-white' : 'border-rule bg-white text-ink hover:border-blue'}`}>
              {on && <Check className="h-4 w-4 text-amber" aria-hidden="true" />}{m.name}
            </button>
          )
        })}
      </div>
      <p className="mono-label mt-3 text-[10px] text-steel">Selected {chosen.length} of 3 · select another to swap</p>
      <div className={`mt-6 grid gap-px bg-rule md:grid-cols-${chosen.length === 1 ? 1 : chosen.length}`} style={{ gridTemplateColumns: `repeat(${chosen.length}, minmax(0,1fr))` }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {chosen.map((m) => (
            <motion.article layout key={m.id} initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="flex min-w-0 flex-col bg-white p-6">
              <h3 className="font-display text-xl font-extrabold text-ink">{m.name}</h3>
              <p className="mt-1 text-sm font-semibold text-blue">{m.subtitle}</p>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-steel">{m.description}</p>
              <div className="mt-5 border-t border-rule pt-4"><p className="mono-label text-[10px] text-blue">Best for</p><p className="mt-1 text-[15px] font-semibold text-ink">{m.bestFor}</p></div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

const TRACKS: { label: string; slugs: string[] }[] = [
  { label: 'Mechanical', slugs: ['mechanical-engineering'] },
  { label: 'Electronics & embedded', slugs: ['embedded-and-automotive-systems', 'internet-of-things', 'vlsi-design-and-verification'] },
  { label: 'Software', slugs: ['programming-languages', 'full-stack-web-development', 'internet-of-things'] },
]

/** Training roadmap: three tracks, programs as connected nodes on scroll-drawn lines. Filter by track. */
export function TrainingRoadmap({ number = '02' }: { number?: string }) {
  const root = useRef<HTMLElement>(null)
  const [f, setF] = useState<string>('All')
  useGsap(root, ({ gsap, reduced }) => {
    if (reduced || !root.current) return
    gsap.utils.toArray<SVGLineElement>('[data-rline]', root.current).forEach((l) => {
      const len = 1000
      gsap.set(l, { strokeDasharray: len, strokeDashoffset: len })
      gsap.to(l, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: l, start: 'top 85%', end: 'top 45%', scrub: true } })
    })
  }, [f])
  const progs = training.programs
  return (
    <section ref={root} className="on-navy relative isolate overflow-hidden bg-navy py-20 text-white lg:py-28" aria-label="Learning roadmap">
      <TechnicalGrid />
      <div className="wrap relative">
        <p className="mono-label flex items-center gap-3 text-cyan"><span className="h-px w-10 bg-cyan" />{number} — Learning roadmap</p>
        <SplitReveal as="h2" className="display-md mt-4 max-w-[20ch] !text-white">Pick a track. See how the programs connect.</SplitReveal>
        <p className="mt-4 max-w-xl text-white/70">Suggested pathways across the six programs, based on what each one covers. Select a program to ask about it.</p>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter tracks">
          {['All', ...TRACKS.map((t) => t.label)].map((x) => (
            <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)} className={`border px-4 py-2 text-sm font-bold transition-colors ${f === x ? 'border-cyan bg-cyan/15 text-cyan' : 'border-white/20 text-white/75 hover:border-white/50'}`}>{x}</button>
          ))}
        </div>
        <div className="mt-12 space-y-12">
          {TRACKS.filter((t) => f === 'All' || f === t.label).map((t) => (
            <div key={t.label}>
              <p className="mono-label mb-4 text-amber">{t.label}</p>
              <div className="relative">
                <svg aria-hidden="true" className="absolute left-0 top-[19px] hidden h-1 w-full sm:block" preserveAspectRatio="none" viewBox="0 0 100 1"><line data-rline x1="0" y1="0.5" x2="100" y2="0.5" stroke="#00d4ff" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
                <ol className="relative grid gap-6 sm:grid-flow-col sm:auto-cols-fr">
                  {t.slugs.map((s, i) => {
                    const p = progs.find((x) => x.slug === s)!
                    return (
                      <li key={s} className="relative">
                        <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border-2 border-cyan bg-navy font-display text-sm font-bold text-cyan">{i + 1}</span>
                        <h3 className="mt-3 font-display text-lg font-bold !text-white">{p.name}</h3>
                        <p className="mt-1 text-sm text-white/65">{p.covers.slice(0, 3).join(' · ')}</p>
                        <Link to={`/training-services?program=${p.slug}#enquiry`} className="mono-label mt-2 inline-block text-[10px] text-amber hover:text-white">Ask about this program →</Link>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
