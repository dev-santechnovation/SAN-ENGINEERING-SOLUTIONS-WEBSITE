import { useRef } from 'react'
import type { ElementType, ReactNode } from 'react'

/** Pointer-following radial spotlight (CSS variables only – no React re-renders). Hover-capable devices only. */
export function CursorSpotlight({ children, className = '', as: Tag = 'div', color = 'rgba(22,139,255,.22)' }: { children: ReactNode; className?: string; as?: ElementType; color?: string }) {
  const ref = useRef<HTMLElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Tag ref={ref} onPointerMove={move} className={`spot relative ${className}`} style={{ '--spot': color } as React.CSSProperties}>
      {children}
    </Tag>
  )
}
