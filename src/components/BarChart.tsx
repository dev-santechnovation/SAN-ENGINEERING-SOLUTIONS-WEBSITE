import type { CSSProperties } from 'react'
import { useInView } from './motion'

interface Datum {
  readonly label: string
  readonly value: number
}

// White bars on a navy band; the last bar is San Blue. No gridlines.
export function BarChart({ data, caption }: { data: readonly Datum[]; caption: string }) {
  const [ref, seen] = useInView<HTMLElement>(0.3)
  const W = 700
  const H = 340
  const top = 40
  const bottom = 40
  const max = Math.max(...data.map((d) => d.value))
  const slot = W / data.length
  const bw = slot * 0.62
  return (
    <figure ref={ref} className={seen ? 'in' : ''}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="h-auto w-full">
        <defs>
          <linearGradient id="barGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#007ac3" />
          </linearGradient>
          <linearGradient id="barWhite" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        {data.map((d, i) => {
          const h = (d.value / max) * (H - top - bottom)
          const x = i * slot + (slot - bw) / 2
          const y = H - bottom - h
          const last = i === data.length - 1
          const s = { '--i': i } as CSSProperties
          return (
            <g key={d.label}>
              <rect
                x={x}
                y={y}
                width={bw}
                height={h}
                rx={6}
                fill={last ? 'url(#barGlow)' : 'url(#barWhite)'}
                className="bar"
                style={s}
              />
              <text
                x={x + bw / 2}
                y={y - 12}
                textAnchor="middle"
                className={`bar-label text-[21px] font-bold ${last ? 'fill-sky-300' : 'fill-white'}`}
                style={s}
              >
                {d.value}
              </text>
              <text x={x + bw / 2} y={H - 12} textAnchor="middle" className="fill-white/75 text-[17px]">
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption className="sr-only">
        {caption}: {data.map((d) => `${d.label} ${d.value}`).join(', ')}
      </figcaption>
    </figure>
  )
}
