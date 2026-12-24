import { useEffect, useRef } from 'react'
import { useGsap } from '../../motion/useGsap'
import { useMotionProfile } from '../../motion/MotionProvider'
import { SplitReveal } from '../../motion/components/SplitReveal'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'
import { MagneticCTA } from '../../motion/components/MagneticCTA'
import { AnimatedCounter } from '../ui/AnimatedCounter'
import { MarqueeStrip } from '../ui/MarqueeStrip'
import { SHOWREEL_TRACKS } from '../../content/showreelTracks'

const STATS = [
  { value: 2017, grouping: false, label: 'Established in' },
  { value: 50, suffix: '+', label: 'Recruiters PAN India' },
  { value: 3.2, decimals: 1, suffix: 'L+', label: 'Candidate profiles' },
  { value: 257, label: 'Company strength (2023*)' },
  { value: 2, suffix: ' hrs', label: 'Basic skillset TAT' },
]
const TICKER = [
  'Product Development', 'CAD / CAM / CAE', 'Design & Checking', 'Data Conversion', 'Permanent & Contract Staffing',
  'Offshore Delivery Centres', 'Heavy Machinery', 'Automotive & EV', 'Aerospace & Defence', 'Embedded & VLSI Training',
]

/**
 * Flagship hero. Entrance (GSAP timeline): grid + light → mask-revealed video → masked headline →
 * copy + CTAs → annotations/stats. On scroll the layers separate in depth and the headline exits through a mask.
 */
export function CinematicHero() {
  const root = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const { profile } = useMotionProfile()
  const track = SHOWREEL_TRACKS[0]
  const playVideo = profile === 'full' || profile === 'optimized'

  // Pause the background video whenever the hero is off-screen
  useEffect(() => {
    const v = video.current
    if (!v || !playVideo) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.05 })
    io.observe(v)
    return () => io.disconnect()
  }, [playVideo])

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
      .from(q('note'), { opacity: 0, x: 24, duration: 0.8, stagger: 0.12 }, 0.95)
      .from(q('stat'), { opacity: 0, y: 30, duration: 0.8, stagger: 0.08 }, 1.0)
      .from(q('scroll'), { opacity: 0, duration: 0.8 }, 1.4)

    if (!full) return

    // ---- scroll-driven transformation ----
    const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.7 }
    gsap.to(q('mediaInner'), { scale: 1.2, yPercent: 14, ease: 'none', scrollTrigger: st })
    gsap.to(q('grid'), { yPercent: 10, ease: 'none', scrollTrigger: st })
    gsap.to(q('headline'), { yPercent: -16, clipPath: 'inset(0 0 62% 0)', ease: 'none', scrollTrigger: { ...st, end: '70% top' } })
    gsap.to(q('copyWrap'), { yPercent: -28, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } })
    gsap.to(q('notes'), { yPercent: -40, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '55% top' } })
    gsap.to(q('stats'), { yPercent: 40, ease: 'none', scrollTrigger: st })

    // ---- pointer depth ----
    const el = root.current!
    const layers = [
      { n: 'mediaInner', k: 14 }, { n: 'notes', k: 18 }, { n: 'grid', k: -8 },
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
        {/* depth layer 0 — cinematic media, revealed through a mask */}
        <div data-h="media" className="absolute inset-0">
          <div data-h="mediaInner" className="absolute -inset-[6%]">
            <img src={track.poster} alt="" className="h-full w-full object-cover" fetchPriority="high" />
            {playVideo && (
              <video
                ref={video}
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1000 data-[on=true]:opacity-100"
                src={track.src}
                poster={track.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                onPlaying={(e) => (e.currentTarget.dataset.on = 'true')}
              />
            )}
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(95deg,#050e1c_8%,rgba(5,14,28,.86)_42%,rgba(7,20,38,.35)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#050e1c_0%,transparent_38%)]" />
        </div>

        {/* depth layer 1 — grid and light */}
        <div data-h="grid" className="absolute inset-0"><TechnicalGrid /></div>
        <div data-h="light" aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[25%] h-[85%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(22,139,255,.38),transparent)] blur-2xl" />

        {/* content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 pb-8 pt-28 sm:px-8 lg:pb-10 lg:pt-28">
          <p data-h="eyebrow" className="mono-label mb-6 flex items-center gap-3 text-cyan">SAN Engineering in Motion
          </p>
          <div data-h="headline" className="lg:max-w-[1100px]">
            <SplitReveal as="h1" when="load" delay={0.45} className="hero-title !text-white">
              Engineering Solutions. <span className="text-amber">Powered by People.</span>
            </SplitReveal>
          </div>
          <div data-h="copyWrap" className="mt-6 max-w-[560px]">
            <p data-h="copy" className="text-[17px] leading-relaxed text-white/80 sm:text-lg">
              CAD / CAM / CAE engineering, skilled technical people and certified industry training for major industries.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span data-h="cta"><MagneticCTA to="/contact-us?type=engineering">Request a Quote</MagneticCTA></span>
              <span data-h="cta"><MagneticCTA to="#services" variant="light" arrow={false} className="!px-1 !border-white/0 !text-white/80 hover:!bg-transparent hover:!text-cyan">Explore services ↓</MagneticCTA></span>
            </div>
          </div>
        </div>

        {/* technical annotations */}
        <ul data-h="notes" aria-hidden="true" className="pointer-events-none absolute right-8 top-[47%] z-10 hidden space-y-10 xl:block">
          {[['CAD', 'Parametric · Multi-CAD'], ['CAE', 'FEA · CFD · MBD'], ['CAM', 'NC / CNC · Tool & mold']].map(([a, b], i) => (
            <li key={a} data-h="note" className="flex items-center gap-4" style={{ marginRight: `${i * 38}px` }}>
              <span className="mono-label text-right text-white/80">{b}</span>
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-cyan" />
              <span className="grid h-11 w-11 place-items-center rounded-full border border-cyan/60 font-display text-[13px] font-bold tracking-wider text-cyan">{a}</span>
            </li>
          ))}
        </ul>

        {/* stats + scroll cue */}
        <div data-h="stats" className="relative z-10 border-t border-white/12 bg-midnight/55 backdrop-blur-sm">
          <div className="mx-auto grid max-w-[1320px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {STATS.map((s, i) => (
              <div key={s.label} data-h="stat" className={`px-5 py-5 sm:px-8 ${i > 0 ? 'lg:border-l lg:border-white/10' : ''}`}>
                <div className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  <AnimatedCounter {...s} />
                </div>
                <div className="mono-label mt-1 text-[12px] text-cyan">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div data-h="scroll" aria-hidden="true" className="absolute bottom-[132px] left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
          <span className="mono-label text-[12px] text-white/80">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-white/20"><i className="absolute inset-x-0 top-0 h-4 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-cyan" /></span>
        </div>
      </section>
      <MarqueeStrip items={TICKER} variant="ticker" />
    </>
  )
}
