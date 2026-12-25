import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { milestonesByYear, sanGroupTimeline, clientDeployments } from '../../content/sanData'
import { useGsap } from '../../motion/useGsap'
import { useMotionProfile, scrollToTarget } from '../../motion/MotionProvider'
import { ScrollTrigger } from '../../motion/gsap'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'
import { ClientLogo } from '../ui/ClientLogo'
import { getClientLogo } from '../../content/clientLogos'

const years = milestonesByYear.map((m) => ({
  ...m,
  entity: sanGroupTimeline.find((g) => g.year === m.year),
  deployments: clientDeployments.filter((c) => c.since === m.year),
}))

/** The year's partners, merged with its deployment records (the two spell some names differently). */
function partnersOf(y: (typeof years)[number]) {
  const keyOf = (name: string) => getClientLogo(name)?.src ?? name
  const records = new Map(y.deployments.map((d) => [keyOf(d.client), d]))
  const listed = y.clients.map((c) => ({ name: c as string, record: records.get(keyOf(c)) }))
  const seen = new Set(listed.map((p) => keyOf(p.name)))
  const extra = y.deployments.filter((d) => !seen.has(keyOf(d.client))).map((d) => ({ name: d.client, record: d }))
  return [...listed, ...extra]
}

function Stage({ y }: { y: (typeof years)[number] }) {
  const reduce = useReducedMotion()
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-5">
        <div className="overflow-hidden">
          <motion.p key={y.year} initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="font-display text-[22vw] font-extrabold leading-[0.9] tracking-tighter text-blue sm:text-[16vw] lg:text-[clamp(5rem,20vh,11rem)]">
            {y.year}
          </motion.p>
        </div>
        {y.entity && <p className="mono-label mt-4 text-orange">{y.entity.name}</p>}
        <h3 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl">{y.title}</h3>
        <p className="mt-3 max-w-lg text-steel">{y.entity ? `${y.entity.summary} ` : ''}{y.note}</p>
        {y.entity && <p className="mt-2 max-w-lg text-sm text-steel">{y.entity.detail}</p>}
      </div>
      <div className="lg:col-span-7">
        <p className="mono-label mb-3 text-blue">Partners supported · {y.year}</p>
        <ul className="flex flex-wrap justify-center gap-3">
          {partnersOf(y).map((p, i) => (
            <motion.li
              key={p.name}
              initial={reduce ? false : { opacity: 0, rotateY: -70, rotate: -8, y: 24 }}
              animate={{ opacity: 1, rotateY: 0, rotate: 0, y: 0 }}
              transition={{ delay: 0.15 + i * 0.09, type: 'spring', stiffness: 170, damping: 17 }}
              className="flex w-[calc(50%-6px)] flex-col items-center gap-2 rounded-[18px] bg-white p-3 text-center shadow-[0_18px_40px_-22px_rgba(7,25,51,.35)] ring-1 ring-rule sm:w-[calc(33.333%-8px)]"
            >
              <ClientLogo name={p.name} className="!h-[56px] !w-full !border-0" />
              <p className="text-[15px] font-semibold leading-tight text-ink">{p.name}</p>
              {p.record && (
                <p className="num rounded-full bg-tint-blue px-3 py-1 text-[13px] font-semibold text-blue">
                  TP {p.record.tp} · FT {p.record.ft}
                </p>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/**
 * 09 — Documentary-style company journey. Desktop: pinned stage whose whole composition (backdrop, numeral, logos)
 * transitions per year, driven by scroll, direct selection or arrow keys. Other profiles: static vertical timeline.
 */
export function CinematicTimeline() {
  const { profile } = useMotionProfile()
  const pinned = profile === 'full'
  const root = useRef<HTMLElement>(null)
  const [k, setK] = useState(0)
  const n = years.length

  useGsap(root, ({ gsap, full }) => {
    if (!full || !root.current) return
    const bar = root.current.querySelector('[data-prog]')
    ScrollTrigger.create({
      id: 'tl-pin', trigger: root.current, start: 'top top', end: `+=${n * 28}%`, pin: true, anticipatePin: 1,
      onUpdate: (s) => {
        setK(Math.min(n - 1, Math.floor(s.progress * n * 0.9999)))
        if (bar) gsap.set(bar, { scaleX: s.progress })
      },
    })
  }, [n])

  const jump = (i: number) => {
    const st = ScrollTrigger.getById('tl-pin')
    if (st) scrollToTarget(st.start + ((i + 0.5) / n) * (st.end - st.start))
    else setK(i)
  }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); jump(Math.min(n - 1, k + 1)) }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); jump(Math.max(0, k - 1)) }
  }

  if (!pinned) {
    return (
      <section className="relative isolate overflow-hidden bg-slate-bg py-20 text-ink" aria-label="Company journey">
        <TechnicalGrid />
        <div className="wrap relative">
          <p className="mono-label text-center text-blue">Our journey</p>
          <h2 className="display-md mx-auto mt-4 max-w-[16ch] text-center text-ink">Growing steadily since 2017.</h2>
          <ol className="relative mt-12 space-y-14 border-l border-blue/30 pl-6 sm:pl-10">
            {years.map((y) => (
              <li key={y.year} className="relative">
                <span className="absolute -left-[31px] top-3 h-3 w-3 rounded-full bg-amber sm:-left-[47px]" />
                <Stage y={y} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <section ref={root} onKeyDown={onKey} aria-label="Company journey" className="relative isolate h-screen overflow-hidden bg-slate-bg text-ink">
      <TechnicalGrid />
      <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-center px-8 pb-24 pt-24">
        <p className="mono-label mb-6 flex items-center gap-3 text-blue">Our journey · growing steadily since 2017</p>
        <AnimatePresence mode="wait">
          <motion.div key={years[k].year} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} aria-live="polite">
            <Stage y={years[k]} />
          </motion.div>
        </AnimatePresence>
      </div>
      <nav aria-label="Select a year" className="absolute inset-x-0 bottom-0 z-10 border-t border-rule bg-white">
        <div className="relative mx-auto flex max-w-[1400px] justify-between px-8">
          {years.map((y, i) => (
            <button key={y.year} type="button" onClick={() => jump(i)} aria-current={i === k ? 'true' : 'false'} className="relative flex-1 py-4 text-left font-display text-lg font-bold text-steel transition-colors hover:text-blue aria-[current=true]:text-ink">
              <span className={`absolute left-0 top-0 h-2.5 w-2.5 -translate-y-1/2 rounded-full ${i <= k ? 'bg-amber' : 'bg-rule'}`} />
              {y.year}
            </button>
          ))}
          <span aria-hidden="true" data-prog className="absolute inset-x-8 top-0 h-px origin-left bg-gradient-to-r from-blue to-amber" style={{ transform: 'scaleX(0)' }} />
        </div>
      </nav>
    </section>
  )
}
