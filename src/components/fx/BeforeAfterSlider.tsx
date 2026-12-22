import { useRef, useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

interface Props {
  src: string
  /** Optional line-drawing version of the same photo, shown on the left of the slider. */
  beforeSrc?: string
  alt: string
  leftLabel?: string
  rightLabel?: string
  className?: string
  aspect?: string
}

/**
 * Interactive CAD Blueprint <-> Finished Machine laser scan comparison viewer.
 * Users drag (or tap) anywhere across the frame to sweep the glowing scan line.
 */
export function BeforeAfterSlider({
  src,
  beforeSrc,
  alt,
  leftLabel = 'CAD Blueprint',
  rightLabel = 'Production Machine',
  className = '',
  aspect = '16 / 9',
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [pct, setPct] = useState(50)
  const [dragging, setDragging] = useState(false)

  const updatePct = (clientX: number) => {
    const el = wrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100))
    setPct(next)
  }

  return (
    <div
      ref={wrapRef}
      style={{ aspectRatio: aspect }}
      onPointerDown={(e) => {
        setDragging(true)
        updatePct(e.clientX)
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (dragging) updatePct(e.clientX)
      }}
      onPointerUp={() => setDragging(false)}
      className={`group relative w-full cursor-ew-resize select-none overflow-hidden border border-rule bg-midnight ${className}`}
    >
      <img src={src} alt={alt} draggable={false} className="h-full w-full object-cover" />

      {beforeSrc ? (
        <img
          src={beforeSrc}
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        />
      ) : (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)`, background: 'rgba(14, 36, 68, 0.14)' }}
        />
      )}

      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(14,36,68,0.6)]"
        style={{ left: `${pct}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2px] border border-white bg-navy text-white shadow-md transition-transform group-hover:scale-105">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      <span className="pointer-events-none absolute left-3 top-3 bg-midnight/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
        {leftLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 bg-midnight/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
        {rightLabel}
      </span>
    </div>
  )
}
