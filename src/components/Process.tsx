import type { CSSProperties } from 'react'
import { useInView } from './motion'

/** Numbered steps: one horizontal line on desktop, vertical on mobile. The line draws in on scroll. */
export function Process({ steps }: { steps: readonly string[] }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.25)
  return (
    <div ref={ref} className={`relative ${seen ? 'in' : ''}`}>
      <div aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-[3px] bg-rule lg:hidden">
        <div className="process-line process-line-v h-full w-full bg-navy" />
      </div>
      <div aria-hidden="true" className="absolute left-6 right-6 top-6 hidden h-[3px] bg-rule lg:block">
        <div className="process-line h-full w-full bg-navy" />
      </div>
      <ol className="relative grid gap-8 lg:grid-cols-7 lg:gap-4">
        {steps.map((s, i) => (
          <li key={s} style={{ '--i': i } as CSSProperties} className="process-step flex items-center gap-5 lg:flex-col lg:items-start lg:gap-5">
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center border-2 bg-white text-lg font-bold ${
                i === steps.length - 1 ? 'border-blue text-blue' : 'border-navy text-navy'
              }`}
            >
              {i + 1}
            </span>
            <span className="text-lg font-semibold leading-snug text-ink">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
