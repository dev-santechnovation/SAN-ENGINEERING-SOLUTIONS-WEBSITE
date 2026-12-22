import type { CSSProperties } from 'react'
import { indiaMap } from '../content/indiaMap'
import { useInView } from './motion'

/** Flat India map in San Blue with nine white pins and no labels. Same artwork as /india-map.svg. */
export function IndiaMap({ className = '' }: { className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.25)
  return (
    <div ref={ref} className={`${seen ? 'in' : ''} ${className}`}>
      <svg
        viewBox={indiaMap.viewBox}
        role="img"
        aria-label="Map of India with nine client site locations"
        className="mx-auto h-auto w-full max-w-md"
      >
        <path d={indiaMap.path} fill="#007AC3" stroke="#007AC3" strokeWidth={2} strokeLinejoin="round" />
        {indiaMap.pins.map((p, i) => (
          <g key={i} style={{ '--i': i } as CSSProperties}>
            <circle cx={p.x} cy={p.y} r={7} fill="#fff" className="pin-pulse" />
            <circle cx={p.x} cy={p.y} r={7} fill="#fff" className="pin" />
          </g>
        ))}
      </svg>
    </div>
  )
}
