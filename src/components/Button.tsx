import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

interface Props {
  to: string
  children: ReactNode
  variant?: 'primary' | 'white' | 'outline' | 'glass' | 'teal' | 'glow' | 'orange' | 'amber'
  className?: string
}

const base =
  'btn inline-flex min-h-[50px] items-center justify-center rounded-[5px] px-6 text-[15px] font-bold tracking-[-0.005em] transition-all duration-200 active:scale-[0.99]'
const variants = {
  primary: 'bg-blue text-white hover:bg-navy',
  white: 'bg-white text-navy hover:bg-pale',
  outline: 'border border-navy/30 bg-white text-navy hover:border-navy hover:bg-navy hover:text-white',
  glass: 'border border-white/50 bg-transparent text-white hover:border-white hover:bg-white hover:text-navy',
  teal: 'bg-teal text-white hover:bg-navy',
  glow: 'bg-blue text-white hover:bg-navy',
  orange: 'bg-amber text-white hover:bg-orange',
  amber: 'bg-amber text-white hover:bg-orange',
}

export function Button({ to, children, variant = 'primary', className = '' }: Props) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <span aria-hidden="true" className="btn-arrow ml-2.5">
        →
      </span>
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
