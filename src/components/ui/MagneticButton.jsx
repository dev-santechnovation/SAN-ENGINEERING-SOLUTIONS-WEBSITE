import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

/**
 * Subtle magnetic pointer attraction wrapper for primary CTA buttons.
 * Disabled cleanly when `prefers-reduced-motion` is enabled.
 */
/**
 * @param {{
 *   children: import('react').ReactNode,
 *   className?: string,
 *   strength?: number,
 * }} props
 */
export function MagneticButton({ children, className = '', strength = 0.22 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 300, damping: 20 })
  const y = useSpring(my, { stiffness: 300, damping: 20 })

  const handleMove = (e) => {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    my.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduce ? undefined : { x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
