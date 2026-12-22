import type { CSSProperties } from 'react'

// Fine CAD line drawings. Every stroke has pathLength=1 so the shared .draw
// styles can animate it being drawn.
interface Stroke {
  d: string
  tone?: 'blue' | 'navy' | 'thin'
}

function Drawing({ strokes, viewBox, label, slow }: { strokes: Stroke[]; viewBox: string; label: string; slow?: boolean }) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={`draw h-full w-full ${slow ? 'draw-slow' : ''}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {strokes.map((s, i) => (
        <path
          key={i}
          d={s.d}
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          stroke={s.tone === 'navy' ? '#174B97' : '#007AC3'}
          strokeWidth={s.tone === 'thin' ? 1 : 2}
          style={{ '--n': i } as CSSProperties}
        />
      ))}
    </svg>
  )
}

const car: Stroke[] = [
  // body shell
  { d: 'M60 300 L60 258 C60 242 82 234 112 230 L250 206 C300 152 372 120 462 118 L640 118 C722 120 782 160 832 206 L908 220 C940 226 950 242 950 264 L950 300', tone: 'navy' },
  // underbody and wheel arches
  { d: 'M60 300 L172 300 M328 300 L682 300 M838 300 L950 300', tone: 'navy' },
  { d: 'M172 300 A78 78 0 0 1 328 300 M682 300 A78 78 0 0 1 838 300' },
  // glass
  { d: 'M292 206 C334 162 384 140 452 137 L452 206 Z' },
  { d: 'M472 137 L630 137 C692 142 738 172 772 206 L472 206 Z' },
  // door and detail lines
  { d: 'M462 137 L462 300 M628 140 L646 300 M500 236 L542 236', tone: 'thin' },
  { d: 'M118 248 L286 226 M880 232 L936 240', tone: 'thin' },
  // wheels
  { d: 'M188 300 a62 62 0 1 0 124 0 a62 62 0 1 0 -124 0' },
  { d: 'M218 300 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0', tone: 'navy' },
  { d: 'M743 300 a62 62 0 1 0 124 0 a62 62 0 1 0 -124 0' },
  { d: 'M773 300 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0', tone: 'navy' },
  // dimension lines and centre marks
  { d: 'M60 372 L950 372 M60 360 L60 384 M950 360 L950 384', tone: 'thin' },
  { d: 'M250 250 L250 350 M205 300 L295 300 M805 250 L805 350 M760 300 L850 300', tone: 'thin' },
]

const excavator: Stroke[] = [
  // tracks
  { d: 'M150 440 H640 a45 45 0 0 1 0 90 H150 a45 45 0 0 1 0 -90 Z', tone: 'navy' },
  { d: 'M205 485 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0 M525 485 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0' },
  // house and cab
  { d: 'M250 440 L250 360 L300 340 L520 340 L520 440 Z', tone: 'navy' },
  { d: 'M330 355 H495 V410 H330 Z' },
  // boom, stick and bucket
  { d: 'M490 345 L690 150 L735 178 L535 372 Z', tone: 'navy' },
  { d: 'M705 152 L905 305 L880 338 L725 190', tone: 'navy' },
  { d: 'M905 305 L965 330 L950 405 L875 380 L880 338' },
  // hydraulic cylinders
  { d: 'M545 340 L665 215 M700 180 L790 262 M878 292 L945 325', tone: 'thin' },
  // dimension line
  { d: 'M150 560 H965 M150 548 V572 M965 548 V572', tone: 'thin' },
]

export function BlueprintCar({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <Drawing strokes={car} viewBox="0 0 1000 420" label="CAD line drawing of a car body" />
    </div>
  )
}

export function BlueprintExcavator({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <Drawing strokes={excavator} viewBox="0 0 1000 580" label="CAD line drawing of an excavator" slow />
    </div>
  )
}
