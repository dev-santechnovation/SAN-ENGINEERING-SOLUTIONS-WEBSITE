import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/**
 * Authoritative corporate page hero with subtle image parallax and crisp blue bottom rule.
 */
/**
 * @param {{
 *   crumb?: string,
 *   trail?: { label: string, to: string } | null,
 *   eyebrow?: string,
 *   title: import('react').ReactNode,
 *   text?: import('react').ReactNode,
 *   image?: string,
 *   videoSrc?: string,
 *   alt?: string,
 *   children?: import('react').ReactNode,
 *   aside?: import('react').ReactNode,
 *   tall?: boolean,
 *   position?: string,
 * }} props
 */
export function PageHero({ crumb = '', trail = null, eyebrow = '', title, text = null, image = '', videoSrc = '', alt = '', children = null, aside = null, tall = false, position = 'center' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])
  const rise = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.52, delay: d, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section ref={ref} className={`on-navy relative isolate overflow-hidden bg-navy text-white ${tall ? 'min-h-[480px] lg:min-h-[540px]' : 'min-h-[320px] lg:min-h-[370px]'}`}>
      {videoSrc && !reduce ? (
        <video
          src={videoSrc}
          poster={image ? `/images/${image}` : undefined}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 -z-30 h-full w-full object-cover opacity-48"
        />
      ) : (
        image && (
          <motion.img
            src={`/images/${image}`}
            alt={alt}
            style={{ y, objectPosition: position }}
            className="absolute inset-0 -z-30 h-[114%] w-full object-cover opacity-44"
            loading="eager"
            fetchPriority="high"
          />
        )
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-r from-navy via-navy/88 to-navy/55" />
      <div aria-hidden="true" className="blueprint-overlay absolute inset-0 -z-10 opacity-30" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1 bg-blue" />

      <div className={`wrap grid items-center gap-8 ${aside ? 'lg:grid-cols-12 lg:gap-10' : ''} ${tall ? 'py-16 lg:py-20' : 'py-12 lg:py-16'} min-h-[inherit]`}>
        <div className={aside ? 'lg:col-span-6' : 'max-w-3xl'}>
          {crumb && (
            <motion.nav {...rise(0)} aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-[13px] font-semibold text-white/75">
              <Link to="/" className="hover:text-white">Home</Link>
              {trail && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link to={trail.to} className="hover:text-white">{trail.label}</Link>
                </>
              )}
              <span aria-hidden="true">/</span>
              <span className="text-amber">{crumb}</span>
            </motion.nav>
          )}
          {eyebrow && (
            <motion.p {...rise(0.05)} className="inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.14em] text-cyan">
              <span aria-hidden="true" className="h-[2px] w-7 bg-amber" />
              {eyebrow}
            </motion.p>
          )}
          <motion.h1 {...rise(0.1)} className="mt-3 !text-white">
            {title}
          </motion.h1>
          {text && (
            <motion.p {...rise(0.16)} className="mt-4 max-w-2xl text-[17.5px] leading-relaxed text-white/85">
              {text}
            </motion.p>
          )}
          {children && (
            <motion.div {...rise(0.22)} className="mt-7 flex flex-wrap items-center gap-4">
              {children}
            </motion.div>
          )}
        </div>
        {aside && (
          <motion.div {...rise(0.18)} className="lg:col-span-6">
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  )
}
