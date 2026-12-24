/** Decorative section backdrop: soft colour washes. */
export function TechnicalGrid({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`tech-grid pointer-events-none absolute inset-0 ${className}`} />
}
