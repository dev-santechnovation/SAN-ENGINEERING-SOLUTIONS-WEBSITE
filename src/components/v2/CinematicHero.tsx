import { useRef } from 'react'
import { useGsap } from '../../motion/useGsap'
import { SplitReveal } from '../../motion/components/SplitReveal'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'
import { MagneticCTA } from '../../motion/components/MagneticCTA'
import { MarqueeStrip } from '../ui/MarqueeStrip'
import { LogoMotion } from './LogoMotion'

const TICKER = [
  'Product Development', 'CAD / CAM / CAE', 'Design & Checking', 'Data Conversion', 'Permanent & Contract Staffing',
  'Offshore Delivery Centres', 'Heavy Machinery', 'Automotive & EV', 'Aerospace & Defence',
]

/**
 * Flagship hero. Entrance (GSAP timeline): grid + light → logo animation → masked headline →
 * copy + CTAs. On scroll the layers separate in depth and the headline exits through a mask.
 */
export function CinematicHero() {
  const root = useRef<HTMLElement>(null)
  useGsap(root, ({ gsap, full, reduced }) => {
    const q = (s: string) => gsap.utils.toArray<HTMLElement>(`[data-h="${s}"]`, root.current)
    if (reduced) return

    // ---- entrance ----
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.from(q('grid'), { opacity: 0, duration: 0.8, ease: 'power2.out' }, 0)
      .from(q('light'), { opacity: 0, scale: 0.6, duration: 1.4 }, 0)
      .from(q('eyebrow'), { opacity: 0, y: 14, duration: 0.7 }, 0.45)
      .from(q('copy'), { opacity: 0, y: 28, duration: 0.8 }, 0.75)
      .from(q('cta'), { opacity: 0, y: 24, duration: 0.8, stagger: 0.09 }, 0.85)
      .from(q('scroll'), { opacity: 0, duration: 0.8 }, 1.4)

    if (!full) return

    // ---- scroll-driven transformation ----
    const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.7 }
    gsap.to(q('mediaInner'), { scale: 1.2, yPercent: 14, ease: 'none', scrollTrigger: st })
    gsap.to(q('grid'), { yPercent: 10, ease: 'none', scrollTrigger: st })
    gsap.to(q('headline'), { yPercent: -16, clipPath: 'inset(0 0 62% 0)', ease: 'none', scrollTrigger: { ...st, end: '70% top' } })
    gsap.to(q('copyWrap'), { yPercent: -28, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } })

    // ---- pointer depth ----
    const el = root.current!
    const layers = [
      { n: 'mediaInner', k: 14 }, { n: 'grid', k: -8 },
    ].map(({ n, k }) => ({ k, x: gsap.quickTo(q(n), 'x', { duration: 1, ease: 'power3.out' }), y: gsap.quickTo(q(n), 'y', { duration: 1, ease: 'power3.out' }) }))
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height - 0.5
      layers.forEach((l) => { l.x(nx * l.k); l.y(ny * l.k) })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
    }
  })

  return (
    <>
      <section ref={root} aria-label="SAN Engineering Solutions" className="on-navy noise relative isolate flex min-h-[640px] flex-col overflow-hidden bg-midnight text-white lg:h-[100svh] lg:max-h-[1100px] lg:min-h-[720px]">
        {/* depth layer 0 — deep blue backdrop */}
        <div data-h="media" className="absolute inset-0">
          <div data-h="mediaInner" className="absolute -inset-[6%] bg-[radial-gradient(60%_70%_at_78%_45%,#0d3a72_0%,#071a36_45%,#050e1c_100%)]" />
        </div>

        {/* the animated logo: beside the words on wide screens, faint behind them on small ones */}
        <div aria-hidden="true" className="pointer-events-none absolute right-[-12%] top-[14%] w-[70%] max-w-[340px] opacity-20 lg:right-[6%] lg:top-1/2 lg:w-[28%] lg:max-w-[380px] lg:-translate-y-1/2 lg:opacity-100">
          <div data-h="logo"><LogoMotion /></div>
        </div>

        {/* depth layer 1 — grid and light */}
        <div data-h="grid" className="absolute inset-0"><TechnicalGrid /></div>
        <div data-h="light" aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[25%] h-[85%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(22,139,255,.38),transparent)] blur-2xl" />

        {/* content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 pb-8 pt-28 sm:px-8 lg:pb-10 lg:pt-28">
          <p data-h="eyebrow" className="mono-label mb-6 flex items-center gap-3 text-cyan">SAN Engineering in Motion
          </p>
          <div data-h="headline" className="lg:max-w-[68%]">
            <SplitReveal as="h1" when="load" delay={0.45} className="hero-title !text-white lg:!text-[clamp(2.6rem,4.7vw,4.6rem)]">
              Engineering Solutions. <span className="text-amber">Powered by People.</span>
            </SplitReveal>
          </div>
          <div data-h="copyWrap" className="mt-6 max-w-[560px]">
            <p data-h="copy" className="text-[17px] leading-relaxed text-white/80 sm:text-lg">
              CAD / CAM / CAE engineering and skilled technical people for major industries.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span data-h="cta"><MagneticCTA to="/contact-us?type=engineering">Request a Quote</MagneticCTA></span>
              <span data-h="cta"><MagneticCTA to="#services" variant="light" arrow={false} className="!px-1 !border-white/0 !text-white/80 hover:!bg-transparent hover:!text-cyan">Explore services ↓</MagneticCTA></span>
            </div>
          </div>
        </div>

        {/* scroll cue */}
        <div data-h="scroll" aria-hidden="true" className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
          <span className="mono-label text-[12px] text-white/80">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-white/20"><i className="absolute inset-x-0 top-0 h-4 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-cyan" /></span>
        </div>
      </section>
      <MarqueeStrip items={TICKER} variant="ticker" />
    </>
  )
}
