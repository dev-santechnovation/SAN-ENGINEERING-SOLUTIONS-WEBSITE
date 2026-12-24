import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { engineering } from '../../content/engineering'
import { useGsap } from '../../motion/useGsap'
import { useMotionProfile, scrollToTarget } from '../../motion/MotionProvider'
import { ScrollTrigger } from '../../motion/gsap'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'

const VISUALS = [
  { img: 'home-cad-workstation.webp', accent: '#168bff', tag: 'CAD · PACKAGING · DFM', alt: 'Engineer modelling assemblies at a CAD workstation' },
  { img: 'industry-automotive.webp', accent: '#00d4ff', tag: 'FEA · CFD · MBD', alt: 'Automotive graphic' },
  { img: 'office-coimbatore-hall.webp', accent: '#7c8cff', tag: 'FIRMWARE · HARDWARE · IOT', alt: 'Workstations at the SAN Coimbatore office' },
  { img: 'office-coimbatore-hall.webp', accent: '#ff961b', tag: 'TOOLING · NC / CNC · SCM', alt: 'Workstations at the SAN Coimbatore office' },
  { img: 'engineering-excavator.webp', accent: '#2fd0a0', tag: 'HARNESS · ROUTING · VALIDATION', alt: 'Construction machinery graphic' },
  { img: 'office-coimbatore-hall.webp', accent: '#ffc24a', tag: 'PLM · LEGACY CONVERSION', alt: 'Workstations at the SAN Coimbatore office' },
] as const

/** A distinct line-art glyph per service (drawn, not stock) so each panel has its own technical atmosphere. */
function Glyph({ i, color }: { i: number; color: string }) {
  const p = { stroke: color, strokeWidth: 1.4, fill: 'none', vectorEffect: 'non-scaling-stroke' } as const
  const g = [
    <g key="0"><rect x="20" y="30" width="110" height="70" {...p} /><path d="M20 30l30-20h110l-30 20M160 10v70l-30 20" {...p} /><path d="M50 65h50M75 45v40" {...p} strokeDasharray="4 4" /></g>,
    <g key="1"><path d="M10 90C40 90 40 20 80 20s40 70 70 70" {...p} /><path d="M10 60h140M10 90h140" {...p} strokeDasharray="2 6" /><circle cx="80" cy="20" r="5" {...p} /></g>,
    <g key="2"><path d="M10 20h40v30h30v30h40M10 50h20M80 20h60M110 50h40" {...p} /><circle cx="50" cy="50" r="4" {...p} /><circle cx="80" cy="80" r="4" {...p} /><rect x="120" y="14" width="30" height="20" {...p} /></g>,
    <g key="3"><path d="M10 90L60 40l30 30 60-50" {...p} /><circle cx="60" cy="40" r="5" {...p} /><circle cx="90" cy="70" r="5" {...p} /><path d="M10 100h140" {...p} strokeDasharray="6 4" /></g>,
    <g key="4"><path d="M10 30c40 0 40 40 80 40s40-30 60-30M10 60c40 0 40 40 80 40M90 20c30 0 30 20 60 20" {...p} /></g>,
    <g key="5"><path d="M20 90l60-30 60 30-60 30zM20 70l60-30 60 30M20 50l60-30 60 30" {...p} /></g>,
  ]
  return <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">{g[i]}</svg>
}

export function EngineeringStory() {
  // no link to the Engineering page while we are already on it
  const onEngineering = useLocation().pathname.startsWith('/engineering-services')
  const { profile } = useMotionProfile()
  const pinned = profile === 'full'
  const root = useRef<HTMLElement>(null)
  const [cur, setCur] = useState(0)
  const services = engineering.services
  const n = services.length

  // ---- pinned desktop choreography (single source of truth: scroll position) ----
  useGsap(root, ({ gsap, full }) => {
    if (!full || !root.current) return
    const q = <T extends HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel, root.current)
    const titles = q('[data-t]'), nums = q('[data-n]'), imgs = q('[data-i]'), lists = q('[data-l]'), tags = q('[data-g]'), navs = q('[data-nav]')
    const glow = q('[data-glow]')[0], bar = q('[data-bar]')[0]
    let now = -1

    const show = (i: number) => {
      const dir = i > now ? 1 : -1
      const prev = now
      now = i
      setCur(i)
      // Robust against scroll jumps: every non-active, non-previous layer is reset instantly; only the previous one animates out.
      const park = (els: HTMLElement[], vars: gsap.TweenVars, out: gsap.TweenVars) =>
        els.forEach((el, k) => {
          if (k === i) return
          gsap.killTweensOf(el)
          if (k === prev) gsap.to(el, out)
          else gsap.set(el, vars)
        })
      park(titles, { y: 190 * dir }, { y: -190 * dir, duration: 0.55, ease: 'power3.inOut' })
      park(nums, { yPercent: 110 * dir }, { yPercent: -110 * dir, duration: 0.55, ease: 'power3.inOut' })
      park(lists, { opacity: 0, pointerEvents: 'none' }, { opacity: 0, y: -16, duration: 0.3, pointerEvents: 'none' })
      park(tags, { opacity: 0 }, { opacity: 0, duration: 0.25 })
      imgs.forEach((el, k) => {
        if (k === i) return
        gsap.killTweensOf(el)
        if (k !== prev) gsap.set(el, { clipPath: 'inset(100% 0 0 0)', zIndex: 1 })
        else el.style.zIndex = '1'
      })
      const d = prev >= 0 ? 0.12 : 0
      gsap.killTweensOf([titles[i], nums[i], lists[i], tags[i], imgs[i]])
      gsap.fromTo(titles[i], { y: 190 * dir, opacity: 1 }, { y: 0, duration: 0.8, ease: 'expo.out', delay: d })
      gsap.fromTo(nums[i], { yPercent: 110 * dir }, { yPercent: 0, duration: 0.8, ease: 'expo.out', delay: d })
      imgs[i].style.zIndex = '2'
      gsap.fromTo(imgs[i], { clipPath: dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.0, ease: 'expo.inOut' })
      gsap.fromTo(imgs[i].querySelector('img'), { scale: 1.3 }, { scale: 1, duration: 1.4, ease: 'expo.out' })
      gsap.fromTo(lists[i], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.3, pointerEvents: 'auto' })
      gsap.fromTo(tags[i], { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.6, delay: 0.5 })
      gsap.to(glow, { backgroundColor: VISUALS[i].accent, duration: 0.9 })
      navs.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'))
    }

    // initial state
    gsap.set(titles, { opacity: 1, y: 190 }); gsap.set(nums, { yPercent: 110 }); gsap.set(lists, { opacity: 0, pointerEvents: 'none' }); gsap.set(tags, { opacity: 0 })
    gsap.set(imgs, { clipPath: 'inset(100% 0 0 0)' })
    show(0)

    ScrollTrigger.create({
      id: 'eng-pin',
      trigger: root.current,
      start: 'top top',
      end: `+=${n * 30}%`,
      pin: true,
      anticipatePin: 1,
      onUpdate: (s) => {
        const i = Math.min(n - 1, Math.floor(s.progress * n * 0.9999))
        if (i !== now) show(i)
        if (bar) gsap.set(bar, { scaleX: s.progress })
      },
    })
    gsap.from(root.current.querySelector('[data-head]'), { opacity: 0, y: 24, duration: 0.8 })
  }, [n])

  const jump = (i: number) => {
    if (!pinned) {
      document.getElementById(`svc-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    const st = ScrollTrigger.getById('eng-pin')
    if (!st) return
    scrollToTarget(st.start + ((i + 0.5) / n) * (st.end - st.start))
  }

  // ------------------------------------------------------------------ stacked layout (mobile / tablet / reduced motion)
  if (!pinned) {
    return (
      <section id="services" aria-label="Engineering capabilities" className="on-navy relative isolate overflow-hidden bg-midnight py-16 text-white lg:py-24">
        <TechnicalGrid className="opacity-70" />
        <div className="wrap relative">
          <p className="mono-label text-cyan">Engineering capabilities</p>
          <h2 className="display-md mt-4 max-w-[18ch] !text-white">{engineering.title}</h2>
          <div className="mt-12 space-y-14">
            {services.map((s, i) => (
              <article key={s.title} id={`svc-${i}`} className="scroll-mt-24 border-t border-white/15 pt-8">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-5xl font-extrabold" style={{ color: VISUALS[i].accent }}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-2xl font-bold !text-white">{s.title}</h3>
                </div>
                <div className="relative mt-5 aspect-[16/10] overflow-hidden">
                  <img src={`/images/${VISUALS[i].img}`} alt={VISUALS[i].alt} loading="lazy" className="h-full w-full object-cover" />
                  <span className="mono-label absolute bottom-3 left-3 bg-midnight/80 px-2 py-1 text-[12px] text-cyan">{VISUALS[i].tag}</span>
                </div>
                <ul className="mt-5 grid gap-2 text-white/80 sm:grid-cols-2">
                  {s.items.map((it) => <li key={it} className="flex gap-2"><span className="mt-2.5 h-px w-4 shrink-0" style={{ background: VISUALS[i].accent }} />{it}</li>)}
                </ul>
              </article>
            ))}
          </div>
          {!onEngineering && <Link to="/engineering-services" className="cta cta--primary mt-12">Explore all engineering <ArrowRight className="cta-arrow h-4 w-4" /></Link>}
        </div>
      </section>
    )
  }

  // ------------------------------------------------------------------ pinned layout (desktop, full motion)
  return (
    <section ref={root} id="services" aria-label="Engineering capabilities" className="on-navy relative isolate h-screen overflow-hidden bg-midnight text-white">
      <div data-glow className="pointer-events-none absolute -left-[10%] top-[10%] h-[80%] w-[60%] rounded-full opacity-25 blur-3xl" style={{ backgroundColor: VISUALS[0].accent }} />
      <TechnicalGrid />

      <div className="relative mx-auto grid h-full max-w-[1400px] grid-cols-12 gap-8 px-8 pb-[5.25rem] pt-20">
        {/* LEFT: number, title, items, CTA */}
        <div className="col-span-5 flex flex-col justify-center">
          <div data-head className="mb-[clamp(6px,3vh,32px)]">
            <p className="mono-label text-cyan">Engineering capabilities</p>
          </div>
          <div className="grid overflow-hidden">
            {services.map((_, i) => (
              <div key={i} data-n className="[grid-area:1/1] font-display text-[clamp(3rem,12vh,8rem)] font-extrabold leading-[0.95] tracking-tighter" style={{ WebkitTextStroke: `1.5px ${VISUALS[i].accent}`, color: 'transparent' }} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </div>
            ))}
          </div>
          <div className="mt-3 grid overflow-hidden py-1">
            {services.map((s) => (
              <h3 key={s.title} data-t className="[grid-area:1/1] font-display text-[clamp(1.6rem,5.2vh,2.6rem)] font-extrabold leading-[1.08] tracking-tight !text-white">{s.title}</h3>
            ))}
          </div>
          <div className="mt-4 grid">
            {services.map((s, i) => (
              <div key={s.title} data-l className="[grid-area:1/1]">
                <ul className="space-y-[clamp(2px,0.9vh,8px)] text-[clamp(14px,2vh,15.5px)] text-white/80">
                  {s.items.map((it) => <li key={it} className="flex gap-3"><span className="mt-[11px] h-px w-5 shrink-0" style={{ background: VISUALS[i].accent }} />{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
          {!onEngineering && <Link to="/engineering-services" className="cta cta--primary mt-[clamp(8px,2vh,20px)] self-start !py-3">Explore all engineering <ArrowRight className="cta-arrow h-4 w-4" /></Link>}
        </div>

        {/* RIGHT: imagery */}
        <div className="relative col-span-7 self-center">
          <div className="relative h-[min(58vh,620px)] w-full overflow-hidden border border-white/15 bg-deep shadow-[0_40px_120px_-40px_rgba(0,0,0,.8)]">
            {services.map((_, i) => (
              <div key={i} data-i className="absolute inset-0" style={{ zIndex: 1 }}>
                <img src={`/images/${VISUALS[i].img}`} alt={VISUALS[i].alt} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-midnight/10" />
                <div className="absolute bottom-5 right-5 h-24 w-32 opacity-80"><Glyph i={i} color={VISUALS[i].accent} /></div>
              </div>
            ))}
            <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-col gap-1">
              {services.map((_, i) => <span key={i} data-g className="mono-label whitespace-nowrap bg-midnight/80 px-2 py-1 text-[12px]" style={{ color: VISUALS[i].accent, position: i === 0 ? 'relative' : 'absolute' }}>{VISUALS[i].tag}</span>)}
            </div>
          </div>
        </div>
      </div>

      {/* bottom: direct selection + progress */}
      <nav aria-label="Select an engineering capability" className="absolute inset-x-0 bottom-0 z-10 border-t border-white/12 bg-midnight/70 backdrop-blur">
        <div className="relative mx-auto flex max-w-[1400px] flex-wrap gap-x-1 px-8">
          {services.map((s, i) => (
            <button key={s.title} data-nav type="button" onClick={() => jump(i)} aria-current={i === cur ? 'true' : 'false'} className="group flex-1 py-2.5 pr-4 text-left leading-tight text-[14px] font-semibold uppercase tracking-[.1em] text-white/80 transition-colors hover:text-white aria-[current=true]:text-white">
              <span className="mono-label mr-2 text-cyan">{String(i + 1).padStart(2, '0')}</span>{s.title}
            </button>
          ))}
          <span aria-hidden="true" data-bar className="absolute inset-x-8 top-0 h-[2px] origin-left bg-gradient-to-r from-cyan to-amber" style={{ transform: 'scaleX(0)' }} />
        </div>
      </nav>
      <p className="sr-only">Scroll to see our engineering services, or select one below.</p>
    </section>
  )
}
