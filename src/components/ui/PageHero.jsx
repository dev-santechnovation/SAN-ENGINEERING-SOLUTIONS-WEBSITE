import { useEffect, useRef, useState } from 'react'
import { useGsap } from '../../motion/useGsap'
import { useMotionProfile } from '../../motion/MotionProvider'
import { SplitReveal } from '../../motion/components/SplitReveal'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'

/**
 * Cinematic inner-page hero. Three compositions:
 *  - "curtain": full-bleed image opens through a clip-path curtain (default)
 *  - "wire":    image framed on the right with a drawn blueprint overlay and scan line
 *  - "center":  centred oversized typography over the grid
 * Title is a masked SplitText reveal; the image exits in depth on scroll (full motion only).
 */
/**
 * @param {{
 *   crumb?: string,
 *   eyebrow?: string,
 *   index?: string,
 *   title: import('react').ReactNode,
 *   text?: import('react').ReactNode,
 *   image?: string,
 *   videoSrc?: string,
 *   alt?: string,
 *   children?: import('react').ReactNode,
 *   aside?: import('react').ReactNode,
 *   tall?: boolean,
 *   position?: string,
 *   variant?: 'curtain' | 'wire' | 'center',
 *   accent?: string,
 *   slides?: { image: string, label: string }[],
 * }} props
 */
export function PageHero({ crumb = '', eyebrow = '', index = '', title, text = null, image = '', videoSrc = '', alt = '', children = null, aside = null, tall = false, position = 'center', variant = 'curtain', accent = '#ff961b', slides = [] }) {
  const [slide, setSlide] = useState(0)
  const count = slides.length
  useEffect(() => {
    if (count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setSlide((i) => (i + 1) % count), 3500)
    return () => clearInterval(t)
  }, [count])
  const root = useRef(null)
  const { profile } = useMotionProfile()
  const playVideo = videoSrc && profile === 'full'

  useGsap(root, ({ gsap, full, reduced }) => {
    if (reduced || !root.current) return
    const q = (s) => gsap.utils.toArray(`[data-p="${s}"]`, root.current)
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    // the picture itself is left alone: hiding it again after first paint made it flicker
    tl.from(q('label'), { opacity: 0, x: -18, duration: 0.7 }, 0.4)
      .from(q('text'), { opacity: 0, y: 22, duration: 0.8 }, 0.75)
      .from(q('actions'), { opacity: 0, y: 22, duration: 0.8 }, 0.9)
      .from(q('aside'), { opacity: 0, y: 40, duration: 1 }, 0.6)
    if (full) {
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 }
      gsap.to(q('img'), { yPercent: 14, scale: 1.1, ease: 'none', scrollTrigger: st })
      gsap.to(q('content'), { yPercent: -14, opacity: 0.1, ease: 'none', scrollTrigger: { ...st, end: '80% top' } })
    }
  }, [variant])

  const minH = tall ? 'min-h-[600px] lg:min-h-[660px]' : 'min-h-[480px] lg:min-h-[540px]'
  return (
    <section ref={root} className={`on-navy noise relative isolate overflow-hidden bg-midnight text-white ${minH}`}>
      {/* media */}
      <div data-p="media" className={`absolute inset-0 -z-30 ${variant === 'wire' ? 'lg:left-[46%]' : ''}`}>
        <div data-p="img" className="absolute -inset-[4%]">
          {slides.map((s, i) => {
            const prev = (slide - 1 + count) % count
            // current sits in view, the last one leaves to the left, the rest wait on the right
            const place = i === slide ? 'translate-x-0 transition-transform' : i === prev ? '-translate-x-full transition-transform' : 'translate-x-full'
            return <img key={s.image} src={`/images/${s.image}`} alt="" loading={i < 2 ? 'eager' : 'lazy'} className={`absolute inset-0 h-full w-full object-cover duration-1000 ease-in-out ${place}`} />
          })}
          {image && !count && <img src={`/images/${image}`} alt={alt} loading="eager" fetchPriority="high" style={{ objectPosition: position }} className="h-full w-full object-cover" />}
          {playVideo && <video src={videoSrc} poster={image ? `/images/${image}` : undefined} autoPlay muted loop playsInline preload="none" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />}
        </div>
      </div>
      <div aria-hidden="true" className={`absolute inset-0 -z-20 ${variant === 'wire' ? 'bg-[linear-gradient(90deg,#050e1c_46%,rgba(5,14,28,.15)_70%,rgba(5,14,28,.55))]' : variant === 'center' ? (count ? 'bg-midnight/65' : 'bg-midnight/80') : 'bg-[linear-gradient(95deg,#050e1c_10%,rgba(5,14,28,.82)_45%,rgba(5,14,28,.4))]'}`} />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-20 h-1/3 bg-gradient-to-t from-midnight to-transparent" />
      <div className="absolute inset-0 -z-10"><TechnicalGrid /></div>
      {count > 0 && <p aria-hidden="true" className="absolute bottom-4 right-5 rounded-full bg-midnight/80 px-4 py-1.5 text-sm font-semibold text-white">{slides[slide].label}</p>}
      {index && <span aria-hidden="true" className="sec-num pointer-events-none absolute -bottom-4 right-4 -z-10 text-white hidden lg:block">{index}</span>}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
      <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-24" style={{ background: accent }} />

      <div data-p="content" className={`wrap relative grid ${minH} items-center gap-10 pb-16 pt-36 ${aside ? 'lg:grid-cols-12' : ''}`}>
        <div className={`${aside ? 'lg:col-span-6' : variant === 'center' ? 'mx-auto max-w-4xl text-center' : 'max-w-3xl'}`}>
          {eyebrow && eyebrow.toLowerCase() !== crumb.toLowerCase() && (
            <p data-p="label" className={`mono-label mb-5 flex items-center gap-3 text-cyan ${variant === 'center' ? 'justify-center' : ''}`}>
{eyebrow}
            </p>
          )}
          <SplitReveal as="h1" when="load" delay={0.4} className="page-title !text-white">{title}</SplitReveal>
          {text && <p data-p="text" className={`mt-6 max-w-2xl text-[17.5px] leading-relaxed text-white/80 ${variant === 'center' ? 'mx-auto' : ''}`}>{text}</p>}
          {children && <div data-p="actions" className={`mt-8 flex flex-wrap items-center gap-4 ${variant === 'center' ? 'justify-center' : ''}`}>{children}</div>}
        </div>
        {aside && <div data-p="aside" className="lg:col-span-6">{aside}</div>}
      </div>
    </section>
  )
}
