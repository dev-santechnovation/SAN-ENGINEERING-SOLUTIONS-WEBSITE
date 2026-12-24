import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Cog, Code, CircuitBoard } from 'lucide-react'
import { skillGroups, skillCount, TIERS, type SkillGroup } from '../../content/skills'
import { Button } from '../Button'
import { skillIcon } from './skillIcons'
import { SkillMark } from './SkillMark'
import { SkillWall } from './SkillWall'

const ICONS = { mechanical: Cog, it: Code, electrical: CircuitBoard }
// the bubble's colour says which tier it is
const TIER_STYLE = { core: { dot: 'bg-blue', text: 'text-blue' }, niche: { dot: 'bg-teal', text: 'text-teal' }, superNiche: { dot: 'bg-orange', text: 'text-orange' } }
// two rings far enough apart that bubbles can never collide, however they turn
const RINGS = [{ radius: 24, seconds: 40, count: 5 }, { radius: 40.5, seconds: 70, count: 9 }]
const PER_PAGE = RINGS[0].count + RINGS[1].count
const BUBBLE = 14.5 // percent of the square
const STEP_MS = 1400
const STEPS_PER_PAGE = 5

const flatten = (g: SkillGroup) => TIERS.flatMap((t) => g[t.key].map(([name, short]) => ({ name, short, tier: t.key })))

/** Three turning orbits of skills round the SAN mark, one discipline at a time, with the complete list below. */
export function SkillOrbit({ cta = { label: 'Request talent', to: '/contact-us?type=staffing' } }: { cta?: { label: string; to: string } }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.2 })
  const reduce = useReducedMotion()
  const [g, setG] = useState(0)
  const [page, setPage] = useState(0)
  const [at, setAt] = useState(0)
  const [held, setHeld] = useState(false)
  const [picked, setPicked] = useState(false)
  const playing = inView && !held && !reduce

  const group = skillGroups[g]
  const skills = flatten(group)
  const pages = Math.ceil(skills.length / PER_PAGE)
  // the last page wraps round to the start so the rings are always full
  const shown = Array.from({ length: PER_PAGE }, (_, i) => skills[(page * PER_PAGE + i) % skills.length])
  const current = shown[(at * 3) % PER_PAGE] // 3 shares no factor with 14, so the spotlight jumps about

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      if (at + 1 < STEPS_PER_PAGE) return setAt(at + 1)
      setAt(0)
      if (page + 1 < pages) return setPage(page + 1)
      setPage(0)
      if (!picked) setG((g + 1) % skillGroups.length) // stay put if the visitor chose a discipline
    }, STEP_MS)
    return () => clearTimeout(t)
  }, [playing, at, page, pages, g, picked])

  const choose = (i: number) => { setG(i); setPage(0); setAt(0); setPicked(true) }
  const rings = [shown.slice(0, RINGS[0].count), shown.slice(RINGS[0].count)]

  return (
    <div>
      <div className="flex flex-col items-center gap-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">Skills we hire for</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-steel">{skillCount} skills in mechanical, IT and electrical, from common roles to very rare ones.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a discipline">
            {skillGroups.map((x, i) => {
              const Icon = ICONS[x.id]
              return (
                <button key={x.id} type="button" aria-pressed={i === g} onClick={() => choose(i)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition ${i === g ? 'border-navy bg-navy text-white' : 'border-rule bg-white text-ink hover:border-blue'}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />{x.label}
                </button>
              )
            })}
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-4 text-sm font-semibold text-steel">
            {TIERS.map((t) => <li key={t.key} className="flex items-center gap-2"><span className={`h-3 w-3 rounded-full ${TIER_STYLE[t.key].dot}`} />{t.label}</li>)}
          </ul>
          <Button to={cta.to} variant="primary" className="mt-7">{cta.label}</Button>
        </div>

        <div className="w-full">
          <div ref={ref} aria-hidden="true" onMouseLeave={() => setHeld(false)} className={`skill-orbit relative mx-auto aspect-square w-full max-w-[720px] ${held ? 'skill-orbit--held' : ''}`}>
            <div className="skill-glow absolute inset-[18%] rounded-full" />
            <div className="absolute inset-[17%] rounded-full border border-dashed border-blue/15" />
            {rings.map((ring, r) => {
              const { radius, seconds } = RINGS[r]
              return (
                <div key={`${group.id}-${page}-${r}`} className="skill-ring pointer-events-none absolute rounded-full border border-dashed border-blue/25" style={{ inset: `${50 - radius}%`, animationDuration: `${seconds}s`, animationDirection: r % 2 ? 'reverse' : 'normal' }}>
                  {ring.map((s, k) => {
                    const i = shown.indexOf(s)
                    const angle = (k / ring.length) * Math.PI * 2 - Math.PI / 2
                    const on = s === current
                    const [, color] = skillIcon(s.short)
                    return (
                      // placed on the ring, then turned the other way so it stays upright
                      <span key={s.name} className="pointer-events-auto absolute block aspect-square -translate-x-1/2 -translate-y-1/2" style={{ width: `${(BUBBLE / (radius * 2)) * 100}%`, left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%`, zIndex: on ? 2 : 1 }}>
                        <span className="skill-ring block h-full w-full" style={{ animationDuration: `${seconds}s`, animationDirection: r % 2 ? 'normal' : 'reverse' }}>
                          <span className="skill-pop block h-full w-full" style={{ animationDelay: `${i * 45}ms` }}>
                            <span title={s.name} onMouseEnter={() => { setAt((i * 5) % PER_PAGE); setHeld(true) }} className={`relative flex h-full w-full flex-col items-center justify-center gap-[0.5cqw] rounded-full bg-white text-center transition duration-500 ${on ? 'scale-[1.18]' : ''}`} style={{ boxShadow: on ? `0 0 0 3px ${color}, 0 18px 36px -10px ${color}99` : '0 16px 34px -14px rgba(7,25,51,.32)' }}>
                              <SkillMark short={s.short} className="skill-icon" />
                              <span className="skill-name font-bold leading-tight text-ink">{s.short}</span>
                              <span className={`skill-dot absolute right-[10%] top-[10%] rounded-full ${TIER_STYLE[s.tier].dot}`} />
                            </span>
                          </span>
                        </span>
                      </span>
                    )
                  })}
                </div>
              )
            })}

            {/* centre: the company mark */}
            <div className="absolute inset-[35.5%] z-[3] flex flex-col items-center justify-center rounded-full bg-white p-[2%] text-center shadow-[0_24px_60px_-18px_rgba(0,87,184,.45)]">
              <img src="/san-logo-color.webp" alt="" width={720} height={295} className="w-[86%]" />
            </div>
          </div>
          {pages > 1 && (
            <div className="mt-3 flex justify-center gap-2">
              {Array.from({ length: pages }, (_, p) => (
                <button key={p} type="button" aria-label={`Show ${group.label} skills, set ${p + 1} of ${pages}`} aria-pressed={p === page} onClick={() => { setPage(p); setAt(0); setPicked(true) }} className={`h-3 rounded-full transition-all ${p === page ? 'w-9 bg-blue' : 'w-3 bg-blue/25'}`} />
              ))}
            </div>
          )}
        </div>
      </div>

      <SkillWall />
    </div>
  )
}
