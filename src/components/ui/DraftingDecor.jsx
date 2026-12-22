/**
 * Subtle precision-drafting rotating CAD reticle / mechanical gear rings
 * for dark engineering hero & case-study sections.
 */
export function DraftingDecor({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="gear-spin h-full w-full text-cyan/25"
      >
        <circle cx="160" cy="160" r="142" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="160" cy="160" r="118" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="160" cy="160" r="92" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
        <line x1="160" y1="6" x2="160" y2="38" stroke="#e87722" strokeWidth="2" />
        <line x1="160" y1="282" x2="160" y2="314" stroke="#e87722" strokeWidth="2" />
        <line x1="6" y1="160" x2="38" y2="160" stroke="#e87722" strokeWidth="2" />
        <line x1="282" y1="160" x2="314" y2="160" stroke="#e87722" strokeWidth="2" />
        <circle cx="160" cy="160" r="5" fill="#e87722" />
      </svg>
    </div>
  )
}
