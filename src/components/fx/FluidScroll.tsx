import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Scroll-linked 3D parallax & depth drift wrapper powered by Framer Motion.
 * Gives sections smooth continuous glide as the user scrolls.
 */
export function ParallaxLayer({
  children,
  offset = 44,
  scale = false,
  tilt = false,
  className = '',
}: {
  children: ReactNode
  offset?: number
  scale?: boolean
  tilt?: boolean
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.35 })
  const y = useTransform(smooth, [0, 1], [offset, -offset])
  const s = useTransform(smooth, [0, 0.5, 1], scale ? [0.94, 1.02, 0.96] : [1, 1, 1])
  const r = useTransform(smooth, [0, 0.5, 1], tilt ? [5, 0, -4] : [0, 0, 0])

  return (
    <div ref={ref} style={{ perspective: '1200px' }} className={className}>
      <motion.div style={{ y, scale: s, rotateX: r, transformStyle: 'preserve-3d' }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Smooth organic spring reveal with slight 3D tilt-up instead of flat linear slide.
 */
export function OrganicReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 38, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Gently bobbing floating glass accent pill or badge.
 */
export function FloatingBadge({
  children,
  delay = 0,
  distance = 10,
  className = '',
}: {
  children: ReactNode
  delay?: number
  distance?: number
  className?: string
}) {
  return (
    <motion.div
      animate={{ y: [-distance, distance, -distance] }}
      transition={{ duration: 5.5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
