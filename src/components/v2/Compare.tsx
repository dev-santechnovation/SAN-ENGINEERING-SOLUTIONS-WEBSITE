import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { staffingModels } from '../../content/sanData'

// the offshore centre model is described on the Engineering page
const MODELS = staffingModels.filter((m) => m.id !== 'odc')

/** Interactive staffing model comparison: choose up to three of the five models and read them side by side. */
export function StaffingCompare() {
  const [sel, setSel] = useState<string[]>(['permanent', 'contract', 'c2h'])
  const reduce = useReducedMotion()
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? (s.length > 1 ? s.filter((x) => x !== id) : s) : s.length >= 3 ? [...s.slice(1), id] : [...s, id]))
  const chosen = MODELS.filter((m) => sel.includes(m.id))
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Choose up to three hiring models to compare">
        {MODELS.map((m) => {
          const on = sel.includes(m.id)
          return (
            <button key={m.id} type="button" aria-pressed={on} onClick={() => toggle(m.id)} className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm font-bold transition-colors ${on ? 'border-navy bg-navy text-white' : 'border-rule bg-white text-ink hover:border-blue'}`}>
              {on && <Check className="h-4 w-4 text-amber" aria-hidden="true" />}{m.name}
            </button>
          )
        })}
      </div>
      <p className="mono-label mt-3 text-center text-[12px] text-steel">Selected {chosen.length} of 3 · select another to swap</p>
      <div className="mt-6 grid grid-cols-1 gap-px bg-rule md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]" style={{ '--n': chosen.length } as React.CSSProperties}>
        <AnimatePresence mode="popLayout" initial={false}>
          {chosen.map((m) => (
            <motion.article layout key={m.id} initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="flex min-w-0 flex-col bg-white p-6">
              <h3 className="font-display text-xl font-extrabold text-ink">{m.name}</h3>
              <p className="mt-1 text-sm font-semibold text-blue">{m.subtitle}</p>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-steel">{m.description}</p>
              <div className="mt-5 border-t border-rule pt-4"><p className="mono-label text-[12px] text-blue">Best for</p><p className="mt-1 text-[15px] font-semibold text-ink">{m.bestFor}</p></div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
