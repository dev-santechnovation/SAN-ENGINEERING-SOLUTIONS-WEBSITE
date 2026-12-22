import { SplitReveal } from '../../motion/components/SplitReveal'

/**
 * Editorial section header: mono label with a drawn rule, large display title revealed through a text mask.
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
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${dark ? 'on-navy' : ''} ${className}`}>
      {eyebrow && (
        <p className={`mono-label flex items-center gap-3 ${center ? 'justify-center' : ''} ${dark ? 'text-cyan' : 'text-blue'}`}>
          <span aria-hidden="true" className={`h-px w-10 ${dark ? 'bg-cyan' : 'bg-blue'}`} />
          {eyebrow}
        </p>
      )}
      <SplitReveal as="h2" className={`display-md mt-4 !text-[clamp(1.9rem,3.6vw,3.3rem)] ${dark ? '!text-white' : ''}`}>{title}</SplitReveal>
      {text && <p className={`mt-4 text-[17px] leading-relaxed ${dark ? 'text-white/80' : 'text-steel'}`}>{text}</p>}
    </div>
  )
}
