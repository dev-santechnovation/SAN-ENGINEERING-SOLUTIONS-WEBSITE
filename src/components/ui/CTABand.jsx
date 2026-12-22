import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '../Button'

/** Crisp solid cobalt/navy engineering CTA strip. */
export function CTABand({
  eyebrow = 'Start a conversation',
  title,
  text = '',
  primaryLabel = 'Discuss Your Project',
  primaryTo = '/contact-us',
  secondaryLabel = '',
  secondaryTo = '',
  secondaryHref = '',
}) {
  const reduce = useReducedMotion()

  return (
    <section className="on-navy relative isolate overflow-hidden bg-navy py-12 text-white lg:py-16">
      <div aria-hidden="true" className="blueprint-overlay absolute inset-0 -z-10 opacity-28" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-1 bg-amber" />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="wrap flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center"
      >
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.14em] text-cyan">
              <span aria-hidden="true" className="h-[2px] w-7 bg-amber" />
              {eyebrow}
            </p>
          )}
          <h2 className="mt-3 !text-white">{title}</h2>
          {text && <p className="mt-3 text-[16.5px] leading-relaxed text-white/82">{text}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button to={primaryTo} variant="amber">
            {primaryLabel}
          </Button>
          {secondaryHref ? (
            <a
              href={secondaryHref}
              className="btn inline-flex min-h-[50px] items-center rounded-[5px] border border-white/50 px-6 text-[15px] font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-navy"
            >
              {secondaryLabel}
            </a>
          ) : (
            secondaryTo && (
              <Button to={secondaryTo} variant="glass">
                {secondaryLabel}
              </Button>
            )
          )}
        </div>
      </motion.div>
    </section>
  )
}
