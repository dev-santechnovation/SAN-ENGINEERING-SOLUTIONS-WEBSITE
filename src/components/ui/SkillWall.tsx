import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { skillGroups, TIERS } from '../../content/skills'

const TIER_STYLE = { core: { dot: 'bg-blue', head: 'bg-blue/10 text-blue' }, niche: { dot: 'bg-teal', head: 'bg-teal/10 text-teal' }, superNiche: { dot: 'bg-orange', head: 'bg-orange/10 text-orange' } }

const PER_PAGE = 4
const SLIDE_MS = 3000

type Group = (typeof skillGroups)[number]

/** The names in one column for one slide; a short column starts again from its top. */
const slide = (list: Group['core'], page: number) => list.slice((page % Math.ceil(list.length / PER_PAGE)) * PER_PAGE).slice(0, PER_PAGE)

/** One discipline: four skills per tier, sliding to the next four by itself. Read more lists them all. */
function SkillTable({ g }: { g: Group }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduce = useReducedMotion()
  const [page, setPage] = useState(0)
  const [all, setAll] = useState(false)
  const [held, setHeld] = useState(false)
  const pages = Math.max(...TIERS.map((t) => Math.ceil(g[t.key].length / PER_PAGE)))
  const playing = inView && !held && !all && !reduce

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setPage((p) => (p + 1) % pages), SLIDE_MS)
    return () => clearTimeout(t)
  }, [playing, page, pages])

  const names = (key: (typeof TIERS)[number]['key']) => (all ? g[key] : slide(g[key], page)).map(([name]) => name)

  return (
    <section
      ref={ref}
      aria-label={`${g.label} skills`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      className="card-lift overflow-hidden rounded-[16px] border border-rule bg-white"
    >
      <h3 className="px-5 pb-3 pt-5 text-center text-2xl font-extrabold text-ink">{g.label}</h3>
      <div className="grid gap-3 px-3 md:grid-cols-3">
        {TIERS.map((t) => (
          <div key={t.key} className="overflow-hidden">
            <h4 className={`flex items-center gap-2 rounded-[10px] px-4 py-2.5 text-[15px] font-bold ${TIER_STYLE[t.key].head}`}>
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${TIER_STYLE[t.key].dot}`} />{t.label}
            </h4>
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={all ? 'all' : page % Math.ceil(g[t.key].length / PER_PAGE)}
                initial={reduce ? false : { opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -40 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                // room for four rows, so the table keeps its height while it slides
                className={all ? 'px-4' : 'px-4 md:h-[248px]'}
              >
                {names(t.key).map((name) => (
                  <li key={name} className={`flex items-center border-b border-rule py-2 text-[15px] leading-snug text-ink last:border-0 ${all ? '' : 'md:h-[62px]'}`}>{name}</li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center gap-3 px-5 pb-5 pt-3">
        {!all && pages > 1 && (
          <div className="flex flex-wrap justify-center gap-2">
            {Array.from({ length: pages }, (_, p) => (
              <button key={p} type="button" aria-label={`Show ${g.label} skills, set ${p + 1} of ${pages}`} aria-pressed={p === page} onClick={() => setPage(p)} className={`h-2.5 rounded-full transition-all ${p === page ? 'w-8 bg-blue' : 'w-2.5 bg-blue/25'}`} />
            ))}
          </div>
        )}
        <button type="button" aria-expanded={all} onClick={() => setAll((a) => !a)} className="rounded-full border border-blue px-5 py-2 text-sm font-bold text-blue transition hover:bg-blue hover:text-white">
          {all ? 'Show less' : 'Read more'}
        </button>
      </div>
    </section>
  )
}

/** Every skill as one table per discipline: Core, Niche and Super Niche side by side (stacked on small screens). */
export function SkillWall() {
  return (
    <div className="mx-auto mt-12 max-w-6xl space-y-8">
      {skillGroups.map((g) => <SkillTable key={g.id} g={g} />)}
    </div>
  )
}
