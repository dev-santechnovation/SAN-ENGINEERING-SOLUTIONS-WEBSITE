import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

/** Crisp architectural photo card with spring hover pop & optional modal click. */
/**
 * @param {{
 *   to?: string,
 *   onClick?: (() => void) | null,
 *   image: string,
 *   alt?: string,
 *   title: import('react').ReactNode,
 *   text?: import('react').ReactNode,
 *   meta?: import('react').ReactNode,
 *   ratio?: string,
 *   overlay?: boolean,
 *   accent?: string,
 * }} props
 */
export function ImageCard({
  to = '',
  onClick = null,
  image,
  alt = '',
  title,
  text = null,
  meta = null,
  ratio = 'aspect-[16/10]',
  overlay = false,
}) {
  const reduce = useReducedMotion()

  const body = (
    <>
      <div className={`img-zoom relative overflow-hidden ${ratio}`}>
        <img src={`/images/${image}`} alt={alt} loading="lazy" className="h-full w-full object-cover" />
        {overlay && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/45 to-transparent transition-opacity duration-300 group-hover:opacity-95"
          />
        )}
        {overlay && (
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <p className="font-display text-[19px] font-bold leading-snug transition-transform duration-300 group-hover:-translate-y-0.5">
              {title}
            </p>
            {meta && <p className="mt-1 text-[12.5px] font-medium text-white/80">{meta}</p>}
            {onClick && (
              <span className="mt-2.5 inline-flex translate-y-1 items-center gap-1 text-[11.5px] font-bold uppercase tracking-wider text-cyan opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                Quick view <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            )}
          </div>
        )}
      </div>
      {!overlay && (
        <div className="relative flex flex-1 flex-col p-6">
          {meta && <p className="eyebrow">{meta}</p>}
          <h3 className="mt-2 text-[22px] font-bold text-ink transition-colors group-hover:text-blue">
            {title}
          </h3>
          {text && <p className="mt-2 flex-1 text-[15px] leading-relaxed text-steel">{text}</p>}
          {to && (
            <span className="mt-5 inline-flex items-center gap-1.5 border-t border-rule pt-3.5 text-[14.5px] font-bold text-navy transition-colors group-hover:text-blue">
              Explore details
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          )}
        </div>
      )}
      <span
        aria-hidden="true"
        className="block h-[3px] w-full origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100"
      />
    </>
  )

  const cls =
    'group flex h-full w-full flex-col overflow-hidden rounded-[6px] border border-rule bg-white text-left shadow-[0_6px_20px_-16px_rgba(11,31,58,0.22)] transition-shadow duration-300 hover:border-blue hover:shadow-[0_22px_40px_-20px_rgba(11,31,58,0.34)]'

  const hoverAnim = reduce
    ? undefined
    : { y: -7, scale: 1.015, transition: { type: 'spring', stiffness: 360, damping: 24 } }
  const tapAnim = reduce ? undefined : { scale: 0.985 }

  if (onClick) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={hoverAnim}
        whileTap={tapAnim}
        className={`${cls} cursor-pointer`}
      >
        {body}
      </motion.button>
    )
  }

  if (to) {
    return (
      <motion.div whileHover={hoverAnim} whileTap={tapAnim} className="h-full">
        <Link to={to} className={cls}>
          {body}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div whileHover={hoverAnim} className={cls}>
      {body}
    </motion.div>
  )
}
