import { motion, useReducedMotion } from 'framer-motion'

/** Sharp, editorial engineering section header — no pill badges or glowing dots. */
/**
 * @param {{
 *   eyebrow?: string,
 *   title: import('react').ReactNode,
 *   text?: import('react').ReactNode,
 *   align?: 'left' | 'center',
 *   dark?: boolean,
 *   className?: string,
 * }} props
 */
export function SectionHeading({ eyebrow = '', title, text = null, align = 'left', dark = false, className = '' }) {
  const reduce = useReducedMotion()
  const center = align === 'center'
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${dark ? 'on-navy' : ''} ${className}`}
    >
      {eyebrow && (
        <p className={`eyebrow inline-flex items-center gap-3 ${dark ? '!text-cyan' : ''}`}>
          <span aria-hidden="true" className={`h-[2px] w-7 ${dark ? 'bg-amber' : 'bg-amber'}`} />
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-2.5 ${dark ? '!text-white' : ''}`}>{title}</h2>
      {text && (
        <p className={`mt-3 text-[17px] leading-relaxed ${dark ? 'text-white/80' : 'text-steel'}`}>
          {text}
        </p>
      )}
    </motion.div>
  )
}
