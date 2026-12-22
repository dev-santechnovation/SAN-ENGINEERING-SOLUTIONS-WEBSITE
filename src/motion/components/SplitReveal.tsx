import { useRef } from 'react'
import type { ElementType, ReactNode } from 'react'
import { useGsap } from '../useGsap'
import { SplitText } from '../gsap'

interface Props {
  as?: ElementType
  children: ReactNode
  className?: string
  /** `load` plays immediately (hero); `scroll` plays when entering the viewport. */
  when?: 'load' | 'scroll'
  delay?: number
  /** Split into masked lines (default) or masked words. */
  by?: 'lines' | 'words'
}

/**
 * Masked typography reveal. Text stays real, selectable, SEO-visible HTML; GSAP SplitText wraps
 * lines/words in overflow masks and slides them up. Fully visible with JS off or reduced motion.
 */
export function SplitReveal({ as: Tag = 'h2', children, className = '', when = 'scroll', delay = 0, by = 'lines' }: Props) {
  const ref = useRef<HTMLElement>(null)
  useGsap(ref, ({ gsap, reduced }) => {
    const el = ref.current
    if (!el || reduced) return
    SplitText.create(el, {
      type: by === 'words' ? 'lines,words' : 'lines',
      mask: 'lines',
      autoSplit: true,
      linesClass: 'split-line',
      onSplit(self) {
        el.classList.add('is-split')
        const targets = by === 'words' ? self.words : self.lines
        return gsap.from(targets, {
          yPercent: 112,
          duration: 0.9,
          ease: 'expo.out',
          stagger: by === 'words' ? 0.055 : 0.09,
          delay,
          scrollTrigger: when === 'scroll' ? { trigger: el, start: 'top 88%', once: true } : undefined,
        })
      },
    })
  })
  return (
    <Tag ref={ref} data-split="" className={className}>
      {children}
    </Tag>
  )
}
