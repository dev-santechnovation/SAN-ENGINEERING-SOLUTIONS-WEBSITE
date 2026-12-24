import { useLayoutEffect, useRef } from 'react'

interface Props {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  priority?: boolean
  children?: React.ReactNode
}

/**
 * A framed picture that fades in once, only if it was not already loaded when it appeared.
 * No clip or zoom effects: replaying those over a visible picture made it flicker.
 */
export function ImageCurtain({ src, alt, className = '', imgClassName = '', priority, children }: Props) {
  const img = useRef<HTMLImageElement>(null)
  useLayoutEffect(() => {
    const el = img.current
    if (!el || el.complete) return
    el.style.opacity = '0'
    const show = () => { el.style.opacity = '1' }
    el.addEventListener('load', show, { once: true })
    el.addEventListener('error', show, { once: true })
    return () => {
      el.removeEventListener('load', show)
      el.removeEventListener('error', show)
      show()
    }
  }, [src])
  return (
    <div className={`relative overflow-hidden bg-rule ${className}`}>
      <img ref={img} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" className={`h-full w-full object-cover transition-opacity duration-500 ${imgClassName}`} />
      {children}
    </div>
  )
}
