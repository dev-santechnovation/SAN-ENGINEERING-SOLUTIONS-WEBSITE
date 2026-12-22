import { motion, useReducedMotion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.04 } },
}

const item = {
  hidden: { opacity: 0, y: 34, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 23, mass: 0.85 },
  },
}

/** Grid/list wrapper whose direct <MotionItem> children spring-pop in cleanly. */
export function MotionList({ children, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={container}
      initial={reduce ? 'show' : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 'some' }}
    >
      {children}
    </Tag>
  )
}

export function MotionItem({ children, className = '', as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag className={className} variants={item}>
      {children}
    </Tag>
  )
}
