import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'

/**
 * Physical 3D perspective tilt card with subtle specular sheen on pointer move.
 */
/**
 * @param {{
 *   children: import('react').ReactNode,
 *   className?: string,
 *   maxTilt?: number,
 * }} props
 */
export function TiltCard({ children, className = '', maxTilt = 7 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const rxRaw = useTransform(py, [0, 1], [maxTilt, -maxTilt])
  const ryRaw = useTransform(px, [0, 1], [-maxTilt, maxTilt])

  const rotateX = useSpring(rxRaw, { stiffness: 320, damping: 24 })
  const rotateY = useSpring(ryRaw, { stiffness: 320, damping: 24 })

  const glareBg = useTransform(
    [px, py],
    ([x, y]) =>
      `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.22), transparent 58%)`,
  )

  function onMove(e) {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  function onLeave() {
    setHovered(false)
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <div style={{ perspective: 950 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        {!reduce && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 rounded-[6px]"
          />
        )}
      </motion.div>
    </div>
  )
}
