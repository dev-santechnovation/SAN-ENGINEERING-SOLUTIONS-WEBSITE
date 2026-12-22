import { useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  intensity?: number
  glare?: boolean
}

/**
 * GPU-accelerated 3D perspective tilt card with live cursor spotlight glare.
 */
export function TiltCard3D({ children, className = '', intensity = 10, glare = true }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)')
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 })

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * intensity
    const ry = (px - 0.5) * intensity
    setTransform(`perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02,1.02,1.02)`)
    setSpot({ x: px * 100, y: py * 100, opacity: 1 })
  }

  const handleLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)')
    setSpot((s) => ({ ...s, opacity: 0 }))
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition: spot.opacity ? 'transform 120ms ease-out' : 'transform 550ms cubic-bezier(0.2, 0.7, 0.2, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: spot.opacity,
            background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(56, 189, 248, 0.2), transparent 55%)`,
          }}
        />
      )}
    </div>
  )
}
