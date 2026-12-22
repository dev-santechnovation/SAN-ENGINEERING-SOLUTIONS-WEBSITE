import type { CSSProperties } from 'react'
import { useInView } from './motion'

interface Datum {
  readonly label: string
  readonly value: number
}

// San Navy line chart with labelled points, drawn in when scrolled into view.
export function LineChart({ data, caption }: { data: readonly Datum[]; caption: string }) {
  const [ref, seen] = useInView<HTMLElement>(0.3)
  const W = 800
  const H = 380
  const padX = 50
  const top = 50
  const bottom = 50
  const max = Math.max(...data.map((d) => d.value))
  const pts = data.map((d, i) => ({
    x: padX + (i * (W - padX * 2)) / (data.length - 1),
    y: H - bottom - (d.value / max) * (H - top - bottom),
    ...d,
  }))
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  return (
    <figure ref={ref} className={seen ? 'in' : ''}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${caption}: ${data.map((d) => `${d.label} ${d.value}`).join(', ')}`} className="h-auto w-full">
        <line x1={padX} x2={W - padX} y1={H - bottom + 14} y2={H - bottom + 14} stroke="#CFD9E6" />
        <path d={path} pathLength={1} className="chart-line" fill="none" stroke="#174B97" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
        {pts.map((p, i) => (
          <g key={p.label} className="chart-dot" style={{ '--i': i } as CSSProperties}>
            <circle cx={p.x} cy={p.y} r={7} fill="#fff" stroke="#174B97" strokeWidth={4} />
            <text x={p.x} y={p.y - 18} textAnchor="middle" className="fill-navy text-[22px] font-semibold">
              {p.value}
            </text>
            <text x={p.x} y={H - 14} textAnchor="middle" className="fill-steel text-[18px]">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="caption mt-3">{caption}</figcaption>
    </figure>
  )
}
