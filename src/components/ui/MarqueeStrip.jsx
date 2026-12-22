import { ClientLogo } from './ClientLogo'

/**
 * Continuous horizontal ticker & corporate partner logo strip — pauses on hover.
 */
/**
 * @param {{
 *   items: readonly string[],
 *   variant?: 'ticker' | 'clients',
 *   reverse?: boolean,
 * }} props
 */
export function MarqueeStrip({ items = [], variant = 'ticker', reverse = false }) {
  const trackCls = reverse ? 'marquee-track-reverse' : 'marquee-track'
  const doubled = [...items, ...items]

  if (variant === 'clients') {
    return (
      <div className="marquee-wrap overflow-hidden py-1.5">
        <div className={`${trackCls} items-center gap-4`}>
          {doubled.map((name, i) => (
            <ClientLogo key={`${name}-${i}`} name={name} variant="card" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="marquee-wrap overflow-hidden bg-blue py-3 text-white">
      <div className={`${trackCls} items-center gap-9`}>
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex shrink-0 items-center gap-3 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-white"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-amber" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
