import type { ReactNode } from 'react'

interface Props {
  tone?: 'white' | 'pale' | 'navy' | 'blue'
  id?: string
  labelledBy?: string
  className?: string
  children: ReactNode
}

const tones = {
  white: 'py-8 lg:py-14',
  pale: 'bg-pale py-16 lg:py-28',
  navy: 'on-navy bg-navy py-16 text-white lg:py-28',
  blue: 'on-navy bg-blue py-16 text-white lg:py-28',
}

export function Section({ tone = 'white', id, labelledBy, className = '', children }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  )
}
