import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { BeforeAfterSlider } from '../fx/BeforeAfterSlider'
import { AnimatedCounter } from './AnimatedCounter'
import { MarqueeStrip } from './MarqueeStrip'
import { ShowreelModal } from './ShowreelModal'
import { DraftingDecor } from './DraftingDecor'
import { MagneticButton } from './MagneticButton'
import { SHOWREEL_TRACKS } from '../../content/showreelTracks'

const STATS = [
  { value: 2017, grouping: false, label: 'Established In' },
  { value: 150, suffix: '+', label: 'Recruiters PAN India' },
  { value: 3.2, decimals: 1, suffix: 'L+', label: 'Candidate Profiles' },
  { value: 257, label: 'Company Strength (2023*)' },
  { value: 2, suffix: ' hrs', label: 'Basic Skillset TAT' },
]

const TICKER_ITEMS = [
  'Product Development',
  'CAD / CAM / CAE',
  'Design & Checking',
  'Data Conversion',
  'Permanent & Contract Staffing',
  'Offshore Delivery Centres',
  'Heavy Machinery',
  'Automotive & EV',
  'Aerospace & Defence',
  'Embedded & VLSI Training',
]

const HEADLINE_WORDS = ['Engineering', 'Solutions.']

export function HomeHero() {
  const heroRef = useRef(null)
  const reduce = useReducedMotion()
  const [reelOpen, setReelOpen] = useState(false)
  const [bgTrack, setBgTrack] = useState(SHOWREEL_TRACKS[0].id)
  const activeVideo = SHOWREEL_TRACKS.find((t) => t.id === bgTrack) ?? SHOWREEL_TRACKS[0]

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08])
  const frameY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -26])

  const rise = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { type: 'spring', stiffness: 220, damping: 24, delay: d },
  })

  return (
    <>
      <section ref={heroRef} className="on-navy relative isolate overflow-hidden bg-navy text-white">
        {/* Live scroll-parallax looping background video */}
        <motion.div
          style={{ y: mediaY, scale: mediaScale }}
          className="absolute inset-0 -z-30 will-change-transform"
        >
          {reduce ? (
            <img
              src={activeVideo.poster}
              alt="Engineering professionals reviewing precision components"
              className="h-full w-full object-cover object-center opacity-45"
              loading="eager"
              fetchPriority="high"
            />
          ) : (
            <video
              key={activeVideo.src}
              src={activeVideo.src}
              poster={activeVideo.poster}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
              className="h-full w-full object-cover object-center opacity-50 transition-opacity duration-500"
            />
          )}
        </motion.div>

        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/55" />
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-t from-navy via-transparent to-navy/40" />
        <div aria-hidden="true" className="blueprint-overlay absolute inset-0 -z-10 opacity-30" />

        {/* Live rotating precision drafting reticle */}
        {!reduce && (
          <DraftingDecor className="absolute -right-24 -top-24 -z-10 hidden h-[420px] w-[420px] lg:block" />
        )}

        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-6">
            <h1 className="hero-h1 !text-white">
              <span className="flex flex-wrap gap-x-3.5 overflow-hidden">
                {HEADLINE_WORDS.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={reduce ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.04 + idx * 0.09 }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="mt-1 inline-block overflow-hidden pb-2">
                <motion.span
                  initial={reduce ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.22 }}
                  className="inline-block text-white underline decoration-amber decoration-4 underline-offset-[10px]"
                >
                  Powered by People.
                </motion.span>
              </span>
            </h1>

            <motion.p {...rise(0.28)} className="mt-5 max-w-xl text-[18px] leading-relaxed text-white/88">
              Integrated CAD / CAM / CAE engineering, specialized technical workforce solutions, and certified industrial training across 13 major sectors.
            </motion.p>

            <motion.div {...rise(0.36)} className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton strength={0.2}>
                <Link
                  to="/contact-us?type=engineering"
                  className="btn group inline-flex min-h-[54px] items-center gap-2.5 rounded-[5px] bg-amber px-7 text-[15.5px] font-bold text-white transition-colors hover:bg-orange"
                >
                  Request a Quote
                  <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
              <motion.button
                type="button"
                onClick={() => setReelOpen(true)}
                whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className="btn group inline-flex min-h-[54px] items-center gap-2.5 rounded-[5px] border border-white/55 bg-white/10 px-6 text-[15.5px] font-semibold text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-navy"
              >
                <Play className="h-4 w-4 fill-current text-amber transition-colors group-hover:text-blue" />
                Watch Showreel
              </motion.button>
              <Link
                to="/engineering-services"
                className="btn inline-flex min-h-[54px] items-center rounded-[5px] border border-white/35 px-6 text-[15px] font-semibold text-white/95 transition hover:border-white hover:bg-white/15"
              >
                Explore Services
              </Link>
            </motion.div>

            {/* Background video reel switcher */}
            <motion.div {...rise(0.42)} className="mt-7 flex flex-wrap items-center gap-2 border-t border-white/15 pt-4">
              <span className="mr-1 font-mono text-[11px] font-bold uppercase tracking-wider text-cyan">
                Reel:
              </span>
              {SHOWREEL_TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setBgTrack(t.id)}
                  className={`relative rounded-[4px] border px-2.5 py-1 text-[11.5px] font-bold transition ${
                    bgTrack === t.id
                      ? 'border-cyan text-white'
                      : 'border-white/20 bg-white/5 text-white/70 hover:border-white/50 hover:text-white'
                  }`}
                >
                  {bgTrack === t.id && (
                    <motion.span
                      layoutId="hero-reel-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-[3px] bg-cyan/25"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              ))}
            </motion.div>

            <motion.p {...rise(0.46)} className="mt-4 text-[13px] font-medium text-white/70">
              SAN Group: SAN Engineering (2017) · SAN Technovation (2022) · SAN Planners (2024)
            </motion.p>
          </div>

          <motion.div
            style={{ y: frameY }}
            initial={reduce ? false : { opacity: 0, scale: 0.92, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 210, damping: 24, delay: 0.18 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[6px] border border-white/25 bg-midnight/85 p-2 shadow-[0_28px_64px_-26px_rgba(0,0,0,0.75)] backdrop-blur-xs">
              <div aria-hidden="true" className="h-[3px] w-full bg-amber" />
              <BeforeAfterSlider
                src="/images/hero-drawing-to-machine.webp"
                beforeSrc="/images/hero-drawing-to-machine-wireframe.webp"
                alt="CAD engineering line drawing transforming into a finished industrial machine"
                leftLabel="CAD Blueprint"
                rightLabel="Production Machine"
                aspect="16 / 10"
                className="!rounded-[3px]"
              />
              <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-2.5 text-[12.5px] font-medium text-white/75">
                <span>Drag slider to compare CAD drawing vs finished assembly</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">Interactive</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated KPI Row */}
        <div className="border-t border-white/15 bg-midnight/90 backdrop-blur-xs">
          <div className="wrap grid grid-cols-2 divide-x divide-white/10 sm:grid-cols-3 lg:grid-cols-5">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 + i * 0.06, type: 'spring', stiffness: 240, damping: 24 }}
                whileHover={reduce ? undefined : { y: -4, backgroundColor: 'rgba(255,255,255,0.06)' }}
                className={`py-5 transition-colors lg:px-6 ${i === 0 ? 'lg:pl-0' : ''}`}
              >
                <p className="font-display text-[30px] font-extrabold leading-none tracking-tight text-white sm:text-[36px]">
                  <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.decimals} grouping={s.grouping !== false} />
                </p>
                <p className="mt-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-cyan">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <MarqueeStrip items={TICKER_ITEMS} variant="ticker" />
      <ShowreelModal open={reelOpen} initialTrack={bgTrack} onClose={() => setReelOpen(false)} />
    </>
  )
}
