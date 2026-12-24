import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { scrollToTarget } from '../MotionProvider'
import { MagneticButton } from '../../components/ui/MagneticButton'

interface Props {
  to: string
  children: React.ReactNode
  variant?: 'primary' | 'ghost' | 'light'
  className?: string
  onClick?: () => void
  arrow?: boolean
}

/** Primary conversion control: magnetic pull, button shine and a travelling arrow. */
export function MagneticCTA({ to, children, variant = 'primary', className = '', onClick, arrow = true }: Props) {
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {arrow && <ArrowRight className="cta-arrow relative z-10 h-4 w-4" aria-hidden="true" />}
    </>
  )
  const cls = `cta cta--${variant} ${className}`
  return (
    <MagneticButton>
      {to.startsWith('#') ? (
        // a jump within the page
        <button type="button" className={cls} onClick={() => { onClick?.(); const el = document.getElementById(to.slice(1)); if (el) scrollToTarget(el, false, -64) }}>{inner}</button>
      ) : to.startsWith('/') || to.startsWith('http') ? (
        <Link to={to} className={cls} onClick={onClick}>{inner}</Link>
      ) : (
        <button type="button" className={cls} onClick={onClick}>{inner}</button>
      )}
    </MagneticButton>
  )
}
