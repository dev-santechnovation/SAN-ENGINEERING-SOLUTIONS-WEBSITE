import { SplitReveal } from '../../motion/components/SplitReveal'
import { TechnicalGrid } from '../../motion/components/TechnicalGrid'
import { MagneticCTA } from '../../motion/components/MagneticCTA'

/** Closing conversion band: dark, gridded, oversized headline, magnetic primary action. */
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
  return (
    <section className="on-navy noise relative isolate overflow-hidden bg-[linear-gradient(135deg,#071426,#0b2242_65%,#0057b8)] py-20 text-white lg:py-28">
      <TechnicalGrid />
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber via-amber/40 to-transparent" />
      <div className="wrap relative flex flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center">
          {eyebrow && <p className="mono-label flex items-center gap-3 text-cyan">{eyebrow}</p>}
          <SplitReveal as="h2" className="display-md mt-5 mx-auto max-w-[22ch] !text-[clamp(2rem,4.4vw,4.2rem)] !text-white">{title}</SplitReveal>
          {text && <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-white/78">{text}</p>}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <MagneticCTA to={primaryTo}>{primaryLabel}</MagneticCTA>
          {secondaryHref ? (
            <a href={secondaryHref} className="cta cta--ghost">{secondaryLabel}</a>
          ) : (
            secondaryTo && <MagneticCTA to={secondaryTo} variant="ghost">{secondaryLabel}</MagneticCTA>
          )}
        </div>
      </div>
    </section>
  )
}
