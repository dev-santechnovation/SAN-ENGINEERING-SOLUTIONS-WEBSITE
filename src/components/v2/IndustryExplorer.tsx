import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { allIndustries } from '../../content/sanData'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'

const STEP_MS = 3500

const GROUP = {
  mobility: { accent: '#ff961b', label: 'Mobility & Aero', related: [['Product development', '/engineering-services#product-development'], ['Design & support', '/engineering-services#design-support']] },
  'heavy-energy': { accent: '#00d4ff', label: 'Heavy, Energy & Defence', related: [['Heavy machinery', '/heavy-machinery'], ['Engineering services', '/engineering-services']] },
  'tech-infra': { accent: '#7c8cff', label: 'IT, Civil & Embedded', related: [['Engineering services', '/engineering-services'], ['Data conversion', '/engineering-services#data-conversion']] },
} as const

/**
 * 08 — Interactive industry explorer. Every industry is one keyboard-accessible tab (arrow keys / Home / End);
 * the stage swaps imagery through an animated mask.
 * Advances by itself while on screen; holds while the pointer or keyboard focus is on it. Verified data comes from allIndustries (13 sectors).
 */
export function IndustryExplorer({ heading = 'Many sectors, one engineering partner.' }: { heading?: string }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  const list = useRef<HTMLDivElement>(null)
  const cur = allIndustries[i]
  const g = GROUP[cur.group]
  const dirRef = useRef(1)
  const go = (n: number) => { dirRef.current = n >= i ? 1 : -1; setI(n) }

  const stage = useRef<HTMLDivElement>(null)
  const inView = useInView(stage, { amount: 0.25 })
  const [held, setHeld] = useState(false)
  const playing = inView && !held && !reduce
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => { dirRef.current = 1; setI((k) => (k + 1) % allIndustries.length) }, STEP_MS)
    return () => clearTimeout(t)
  }, [playing, i])

  // on small screens the names are a sideways strip: keep the current one in view without moving the page
  useEffect(() => {
    const box = list.current
    const tab = box?.querySelectorAll<HTMLButtonElement>('[role=tab]')[i]
    if (box && tab && box.scrollWidth > box.clientWidth) box.scrollTo({ left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
  }, [i])

  const onKey = (e: React.KeyboardEvent) => {
    const N = allIndustries.length
    let n = i
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % N
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + N) % N
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = N - 1
    else return
    e.preventDefault()
    go(n)
    list.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[n]?.focus()
  }

  return (
    <section id="industries" className="on-navy relative isolate overflow-hidden bg-midnight py-16 text-white lg:py-20" aria-label="Industries we serve">
      <TechnicalGrid />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <p className="mono-label flex items-center gap-3 text-cyan">Industries</p>
        <h2 className="display-lg mt-5 max-w-[22ch] !text-white lg:!text-[clamp(2.2rem,min(4.6vw,8vh),5rem)]">{heading}</h2>

        <div ref={stage} onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* navigation: horizontal scroller on small screens, typographic list on desktop */}
          <div ref={list} role="tablist" aria-label="Industries" aria-orientation="vertical" onKeyDown={onKey}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:col-span-4 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0">
            {allIndustries.map((x, k) => {
              const on = k === i
              return (
                <button key={x.slug} role="tab" id={`ind-tab-${x.slug}`} aria-selected={on} aria-controls="ind-panel" tabIndex={on ? 0 : -1} type="button" onClick={() => go(k)}
                  className={`group relative shrink-0 whitespace-nowrap border px-4 py-2.5 text-left transition-colors lg:flex lg:w-full lg:items-baseline lg:gap-4 lg:whitespace-normal lg:border-0 lg:border-b lg:border-white/10 lg:px-0 lg:py-[clamp(3px,0.8vh,9px)] ${on ? 'border-cyan bg-cyan/10 text-white' : 'border-white/15 text-white/80 hover:text-white'}`}>
                  <span className="mono-label hidden text-[12px] lg:inline" style={{ color: on ? GROUP[x.group].accent : undefined }}>{String(k + 1).padStart(2, '0')}</span>
                  <span className={`font-display text-sm font-bold sm:text-base lg:text-[clamp(1rem,2.3vh,1.3rem)] lg:leading-tight lg:transition-transform lg:duration-300 ${on ? 'lg:translate-x-3' : 'lg:group-hover:translate-x-2'}`}>{x.name}</span>
                  {on && <motion.span layoutId="ind-bar" aria-hidden="true" className="absolute bottom-0 left-0 hidden h-px w-full lg:block" style={{ background: g.accent }} />}
                </button>
              )
            })}
          </div>

          {/* stage */}
          <div id="ind-panel" role="tabpanel" aria-labelledby={`ind-tab-${cur.slug}`} className="lg:col-span-8">
            <div className="relative aspect-[4/3] overflow-hidden border border-white/15 sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(340px,62vh,680px)]">
              <AnimatePresence initial={false} custom={dirRef.current}>
                <motion.img
                  key={cur.slug}
                  src={`/images/${cur.image}`}
                  alt={`${cur.name} engineering`}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={reduce ? { opacity: 0 } : { clipPath: dirRef.current > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)', scale: 1.2 }}
                  animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0 0 0)', scale: 1 }}
                  exit={{ opacity: 1, zIndex: 0 }}
                  transition={{ duration: reduce ? 0.2 : 0.95, ease: [0.76, 0, 0.24, 1] }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/35 to-transparent" />
              <span className="mono-label absolute left-4 top-4 bg-midnight/80 px-2 py-1 text-[12px]" style={{ color: g.accent }}>{g.label}</span>
              <span aria-hidden="true" className="absolute right-4 top-3 font-display text-6xl font-extrabold text-white/15">{String(i + 1).padStart(2, '0')}</span>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10"><motion.i className="block h-full" style={{ background: g.accent }} animate={{ width: `${((i + 1) / allIndustries.length) * 100}%` }} transition={{ duration: 0.6 }} /></div>
              <AnimatePresence mode="wait">
                <motion.div key={cur.slug} className="absolute inset-x-0 bottom-0 p-5 sm:p-8" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, delay: reduce ? 0 : 0.35 }}>
                  <h3 className="font-display text-3xl font-extrabold !text-white sm:text-5xl">{cur.name}</h3>
                  <p className="mt-2 max-w-2xl text-[15px] text-white/80 sm:text-base">{cur.summary}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="mono-label text-cyan">Capabilities</p>
                <p className="mt-2 text-white/80">{cur.capabilities}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cur.skills.map((s) => <li key={s} className="border border-white/18 px-2.5 py-1 text-[14px] text-white/80">{s}</li>)}
                </ul>
              </div>
              <div>
                <p className="mono-label text-cyan">Related services</p>
                <ul className="mt-2 space-y-1">
                  {g.related.map(([l, to]) => (
                    <li key={to}><Link to={to} className="group inline-flex items-center gap-2 font-semibold text-white hover:text-amber">{l}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link></li>
                  ))}
                  {cur.detailLink && <li><Link to={cur.detailLink} className="inline-flex items-center gap-2 font-semibold text-amber">{cur.name} detail <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></li>}
                </ul>
                <Link to={`/contact-us?type=engineering&industry=${cur.slug}`} className="cta cta--primary mt-5">Discuss a {cur.name.toLowerCase()} project <ArrowRight className="cta-arrow h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
