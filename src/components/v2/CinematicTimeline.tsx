import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { milestonesByYear, sanGroupTimeline, clientDeployments } from '../../content/sanData'
import { useGsap } from '../../motion/useGsap'
import { useMotionProfile, scrollToTarget } from '../../motion/MotionProvider'
import { ScrollTrigger } from '../../motion/gsap'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'
import { ClientLogo } from '../ui/ClientLogo'

const BG: Record<string, string> = {
  '2017': 'industry-agriculture-machinery.webp',
  '2022': 'training-workstations.webp',
  '2023': 'industry-aerospace.webp',
  '2024': 'industry-mining-and-construction.webp',
  '2025': 'industry-energy.webp',
}

const years = milestonesByYear.map((m) => ({
  ...m,
  entity: sanGroupTimeline.find((g) => g.year === m.year),
  deployments: clientDeployments.filter((c) => c.since === m.year),
}))

function Stage({ y }: { y: (typeof years)[number] }) {
  const reduce = useReducedMotion()
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <div className="overflow-hidden">
            <motion.p key={y.year} initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="font-display text-[22vw] font-extrabold leading-[0.82] tracking-tighter text-white/95 sm:text-[16vw] lg:text-[clamp(6rem,24vh,13rem)]" style={{ WebkitTextStroke: '0' }}>
              {y.year}
            </motion.p>
          </div>
          {y.entity && <p className="mono-label mt-4 text-amber">{y.entity.name}</p>}
          <h3 className="mt-2 font-display text-2xl font-extrabold !text-white sm:text-4xl">{y.title}</h3>
          <p className="mt-3 max-w-lg text-white/80">{y.entity ? `${y.entity.summary} ` : ''}{y.note}</p>
          {y.entity && <p className="mt-2 max-w-lg text-sm text-white/60">{y.entity.detail}</p>}
        </div>
        <div className="lg:col-span-6">
          <p className="mono-label mb-3 text-cyan">Partners supported · {y.year}</p>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {y.clients.map((c) => (
              <li key={c} className="bg-white p-1.5"><ClientLogo name={c} className="!h-[64px] !w-full !border-0" /></li>
            ))}
          </ul>
          {y.deployments.length > 0 && (
            <dl className="mt-4 grid gap-px bg-white/10 text-sm">
              {y.deployments.map((d) => (
                <div key={d.client} className="flex items-center justify-between gap-4 bg-midnight/70 px-3 py-2">
                  <dt className="text-white/85">{d.client}</dt>
                  <dd className="mono-label whitespace-nowrap text-[10px] text-cyan">TP {d.tp} · FT {d.ft}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </>
  )
}

/**
 * 09 — Documentary-style company journey. Desktop: pinned stage whose whole composition (backdrop, numeral, logos)
 * transitions per year, driven by scroll, direct selection or arrow keys. Other profiles: static vertical timeline.
 */
export function CinematicTimeline({ number = '09' }: { number?: string }) {
  const { profile } = useMotionProfile()
  const pinned = profile === 'full'
  const root = useRef<HTMLElement>(null)
  const [k, setK] = useState(0)
  const reduce = useReducedMotion()
  const n = years.length

  useGsap(root, ({ gsap, full }) => {
    if (!full || !root.current) return
    const bar = root.current.querySelector('[data-prog]')
    ScrollTrigger.create({
      id: 'tl-pin', trigger: root.current, start: 'top top', end: `+=${n * 50}%`, pin: true, anticipatePin: 1,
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
      <section className="on-navy relative isolate overflow-hidden bg-midnight py-20 text-white" aria-label="Company journey">
        <TechnicalGrid />
        <div className="wrap relative">
          <p className="mono-label text-cyan">{number} — Our journey</p>
          <h2 className="display-md mt-4 max-w-[16ch] !text-white">Built steadily since 2017.</h2>
          <ol className="relative mt-12 space-y-14 border-l border-cyan/40 pl-6 sm:pl-10">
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
    <section ref={root} onKeyDown={onKey} aria-label="Company journey" className="on-navy relative isolate h-screen overflow-hidden bg-midnight text-white">
      <AnimatePresence initial={false}>
        <motion.img key={years[k].year} src={`/images/${BG[years[k].year]}`} alt="" aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 0 100%)', scale: 1.15 }} animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1, opacity: 0.32 }} exit={{ opacity: 0 }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }} />
      </AnimatePresence>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#050e1c_15%,rgba(5,14,28,.55))]" />
      <TechnicalGrid />
      <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-center px-8 pb-24 pt-24">
        <p className="mono-label mb-6 flex items-center gap-3 text-cyan"><span className="h-px w-10 bg-cyan" /> {number} — Our journey · built steadily since 2017</p>
        <AnimatePresence mode="wait">
          <motion.div key={years[k].year} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} aria-live="polite">
            <Stage y={years[k]} />
          </motion.div>
        </AnimatePresence>
      </div>
      <nav aria-label="Select a year" className="absolute inset-x-0 bottom-0 z-10 border-t border-white/12 bg-midnight/70 backdrop-blur">
        <div className="relative mx-auto flex max-w-[1400px] justify-between px-8">
          {years.map((y, i) => (
            <button key={y.year} type="button" onClick={() => jump(i)} aria-current={i === k ? 'true' : 'false'} className="relative flex-1 py-4 text-left font-display text-lg font-bold text-white/45 transition-colors hover:text-white aria-[current=true]:text-white">
              <span className={`absolute left-0 top-0 h-2.5 w-2.5 -translate-y-1/2 rounded-full ${i <= k ? 'bg-amber' : 'bg-white/30'}`} />
              {y.year}
            </button>
          ))}
          <span aria-hidden="true" data-prog className="absolute inset-x-8 top-0 h-px origin-left bg-gradient-to-r from-cyan to-amber" style={{ transform: 'scaleX(0)' }} />
        </div>
      </nav>
    </section>
  )
}
