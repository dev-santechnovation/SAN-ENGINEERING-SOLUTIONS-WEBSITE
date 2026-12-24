import { useEffect, useRef } from 'react'

/** Anything the cursor should react to: controls, logos, photos and bordered cards. */
const OBJECTS = 'a, button, [role="button"], summary, label, img, [tabindex]:not([tabindex="-1"]), .card-lift, .logo-track li, [class*="rounded-"][class*="border"]'
const FIELDS = 'input, textarea, select, iframe'

/**
 * Site-wide cursor effect: a ring trails the pointer and swells into a soft glow over any object.
 * The normal cursor stays. Mouse only; off for touch screens and reduced motion.
 */
export function CursorFx() {
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ring.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let x = 0, y = 0, cx = 0, cy = 0, frame = 0
    const follow = () => {
      cx += (x - cx) * 0.22
      cy += (y - cy) * 0.22
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      // stop the loop once the ring has caught up
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.2 ? requestAnimationFrame(follow) : 0
    }
    const over = (target: EventTarget | null) => {
      const t = target instanceof Element ? target : null
      el.dataset.state = t?.closest(FIELDS) ? 'hidden' : t?.closest(OBJECTS) ? 'object' : 'idle'
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      if (!el.dataset.on) { cx = x; cy = y; el.dataset.on = 'true' }
      over(e.target)
      frame ||= requestAnimationFrame(follow)
    }
    const down = () => { el.dataset.down = 'true' }
    const up = () => { delete el.dataset.down }
    const leave = () => { delete el.dataset.on }
    // the page can scroll under a still pointer
    const scroll = () => over(document.elementFromPoint(x, y))

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    window.addEventListener('scroll', scroll, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('scroll', scroll)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div ref={ring} aria-hidden="true" className="cursor-fx">
      <span />
    </div>
  )
}
