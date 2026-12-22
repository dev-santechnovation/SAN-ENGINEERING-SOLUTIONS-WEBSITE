interface Props {
  tone?: 'dark' | 'light'
  /** Show corner coordinate readouts. */
  coords?: boolean
  scan?: boolean
  className?: string
}

/** Decorative engineering grid: fine + major lines, registration marks, coordinates and a CAD-style scan line. */
export function TechnicalGrid({ tone = 'dark', coords = true, scan = true, className = '' }: Props) {
  return (
    <div aria-hidden="true" className={`tech-grid tech-grid--${tone} pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {scan && <span className="tech-scan" />}
      {coords && (
        <>
          <span className="tech-coord left-4 top-4">X 000.00 / Y 000.00</span>
          <span className="tech-coord right-4 top-4">SAN-ENG · REV 2025</span>
          <span className="tech-coord bottom-4 left-4">SCALE 1:1</span>
        </>
      )}
      <i className="tech-reg left-3 top-3" />
      <i className="tech-reg right-3 top-3 rotate-90" />
      <i className="tech-reg bottom-3 right-3 rotate-180" />
      <i className="tech-reg bottom-3 left-3 -rotate-90" />
    </div>
  )
}
