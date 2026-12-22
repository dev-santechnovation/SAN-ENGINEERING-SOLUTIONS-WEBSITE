import { motion, useReducedMotion } from 'framer-motion'

/**
 * Spring scroll-triggered reveal wrapper guaranteed to trigger on every viewport.
 */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  as = 'div',
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const offset =
    direction === 'left'
      ? { x: -34, y: 0, scale: 0.97 }
      : direction === 'right'
        ? { x: 34, y: 0, scale: 0.97 }
        : direction === 'none'
          ? { x: 0, y: 0, scale: 0.97 }
          : { x: 0, y: 30, scale: 0.97 }

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ type: 'spring', stiffness: 220, damping: 24, delay }}
    >
      {children}
    </Tag>
  )
}
