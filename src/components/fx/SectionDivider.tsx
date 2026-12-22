interface Props {
  top: string
  bottom: string
  flip?: boolean
  variant?: 'wave' | 'aero' | 'arc'
  className?: string
}

/**
 * Flowing organic SVG transition dividers so sections blend fluidly
 * instead of stacking as hard horizontal rectangles.
 */
export function SectionDivider({ top, bottom, flip = false, variant = 'aero', className = '' }: Props) {
  const paths = {
    aero: {
      back: 'M0,48 C260,118 520,8 820,66 C1060,112 1280,26 1440,56 L1440,120 L0,120 Z',
      front: 'M0,74 C290,20 560,116 880,60 C1140,16 1300,90 1440,68 L1440,120 L0,120 Z',
    },
    wave: {
      back: 'M0,62 C360,126 720,0 1080,64 C1260,96 1360,52 1440,42 L1440,120 L0,120 Z',
      front: 'M0,84 C320,24 680,118 1040,54 C1240,20 1360,72 1440,80 L1440,120 L0,120 Z',
    },
    arc: {
      back: 'M0,98 Q720,0 1440,98 L1440,120 L0,120 Z',
      front: 'M0,108 Q720,18 1440,108 L1440,120 L0,120 Z',
    },
  }[variant]

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: top }}
      className={`pointer-events-none relative -my-px w-full overflow-hidden leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block h-[54px] w-full sm:h-[78px] lg:h-[96px] ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path d={paths.back} fill={bottom} fillOpacity="0.28" />
        <path d={paths.front} fill={bottom} />
      </svg>
    </div>
  )
}
