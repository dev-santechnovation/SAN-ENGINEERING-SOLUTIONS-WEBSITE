import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

interface Props {
  to: string
  children: ReactNode
  variant?: 'primary' | 'white' | 'outline' | 'glass' | 'teal' | 'glow' | 'orange' | 'amber'
  className?: string
}

const base = 'btn cta'
const variants = {
  primary: 'bg-blue text-white shadow-[0_10px_30px_-12px_rgba(0,87,184,.7)] hover:bg-electric',
  white: 'bg-white text-navy hover:bg-pale',
  outline: 'cta--light',
  glass: 'cta--ghost',
  teal: 'bg-teal text-white hover:bg-navy',
  glow: 'bg-blue text-white hover:bg-electric',
  orange: 'cta--primary',
  amber: 'cta--primary',
}

export function Button({ to, children, variant = 'primary', className = '' }: Props) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <span aria-hidden="true" className="cta-arrow ml-1">→</span>
    </Link>
  )
}

export function TextLink({ to, children, className = '' }: Omit<Props, 'variant'>) {
  const cls = `link-arrow inline-flex items-center text-[15px] font-bold text-blue underline decoration-blue/35 underline-offset-4 transition-colors hover:text-navy hover:decoration-navy ${className}`
  const inner = (
    <>
      {children}
      <span aria-hidden="true" className="btn-arrow ml-1.5 no-underline">
        →
      </span>
    </>
  )
  if (to.startsWith('#')) return <a href={to} className={cls}>{inner}</a>
  return <Link to={to} className={cls}>{inner}</Link>
}
