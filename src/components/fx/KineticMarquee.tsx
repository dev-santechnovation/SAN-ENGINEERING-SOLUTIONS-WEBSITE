interface Props {
  items: readonly string[]
  reverse?: boolean
  dark?: boolean
  speedSeconds?: number
  className?: string
}

/**
 * Infinite smooth kinetic marquee ribbon that pauses gently on hover.
 */
export function KineticMarquee({ items, reverse = false, dark = false, speedSeconds = 36, className = '' }: Props) {
  const repeated = [...items, ...items]
  return (
    <div className={`marquee-wrap relative overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r ${
          dark ? 'from-[#071426] to-transparent' : 'from-white to-transparent'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l ${
          dark ? 'from-[#071426] to-transparent' : 'from-white to-transparent'
        }`}
      />
      <div
        className={`marquee-track flex w-max gap-4 ${reverse ? 'marquee-reverse' : ''}`}
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        {repeated.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={`inline-flex shrink-0 items-center gap-3 rounded-full border px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300 ${
              dark
                ? 'border-white/15 bg-white/5 text-white/85 hover:border-sky-400/60 hover:bg-sky-400/10 hover:text-white'
                : 'border-rule bg-pale/60 text-navy hover:border-blue hover:bg-navy hover:text-white'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-sky-400' : 'bg-blue'}`} />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
