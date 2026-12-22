import { useState } from 'react'
import { getClientLogo } from '../../content/clientLogos'

/**
 * Reusable client logo renderer supporting 3 crisp layouts:
 * - "card": Marquee & logo-wall tile (fixed balanced box, clean aspect fit)
 * - "inline": Small logo beside client name inside deployment tables
 * - "badge": Compact logo + name tag for Careers client opening cards
 */
/**
 * @param {{
 *   name: string,
 *   variant?: 'card' | 'inline' | 'badge',
 *   showText?: boolean,
 *   className?: string,
 * }} props
 */
export function ClientLogo({ name, variant = 'card', showText = true, className = '' }) {
  const [broken, setBroken] = useState(false)
  const entry = getClientLogo(name)

  if (variant === 'inline') {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        {entry && !broken ? (
          <span className="flex h-8 w-14 shrink-0 items-center justify-center rounded-[3px] border border-rule bg-white px-1.5 py-1">
            <img
              src={entry.src}
              alt=""
              aria-hidden="true"
              onError={() => setBroken(true)}
              className={`max-h-full max-w-full object-contain ${entry.darken ? 'brightness-0' : ''}`}
            />
          </span>
        ) : (
          <span className="flex h-8 w-14 shrink-0 items-center justify-center rounded-[3px] border border-rule bg-slate-bg font-display text-[10px] font-bold uppercase tracking-wider text-navy">
            {name.slice(0, 3)}
          </span>
        )}
        {showText && <span className="font-semibold text-ink">{name}</span>}
      </span>
    )
  }

  if (variant === 'badge') {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-[4px] border border-rule bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy ${className}`}
      >
        {entry && !broken && (
          <img
            src={entry.src}
            alt=""
            aria-hidden="true"
            onError={() => setBroken(true)}
            className="h-4 w-auto max-w-[44px] object-contain"
          />
        )}
        <span>{name}</span>
      </span>
    )
  }

  // Default "card" variant (marquee & logo wall)
  if (entry && !broken) {
    if (entry.withLabel) {
      return (
        <div
          className={`flex h-[76px] w-[192px] shrink-0 items-center justify-center gap-2.5 rounded-[5px] border border-rule bg-white px-5 py-3 transition-colors hover:border-blue ${className}`}
        >
          <img
            src={entry.src}
            alt={name}
            title={name}
            loading="lazy"
            onError={() => setBroken(true)}
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span className="font-display text-[15px] font-extrabold tracking-tight text-navy">
            {entry.label ?? name}
          </span>
        </div>
      )
    }

    return (
      <div
        className={`flex h-[76px] w-[192px] shrink-0 items-center justify-center rounded-[5px] border border-rule bg-white px-5 py-3 transition-colors hover:border-blue ${className}`}
      >
        <img
          src={entry.src}
          alt={name}
          title={name}
          loading="lazy"
          onError={() => setBroken(true)}
          className={`max-h-[46px] max-w-[144px] object-contain ${entry.darken ? 'brightness-0' : ''}`}
        />
      </div>
    )
  }

  return (
    <div
      className={`flex h-[76px] w-[192px] shrink-0 items-center justify-center rounded-[5px] border border-rule bg-white px-5 py-3 text-center font-display text-[14.5px] font-bold tracking-tight text-navy transition-colors hover:border-blue hover:text-blue ${className}`}
    >
      {name}
    </div>
  )
}
