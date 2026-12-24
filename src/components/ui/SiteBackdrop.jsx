/**
 * Fixed, subtle corporate background layer rendered behind every public page:
 * soft colour washes + crisp SAN logo watermark + geometric
 * interlocking diamond marks mirroring the SAN logo emblem.
 * Keeps cards and text razor-sharp while eliminating flat blank white areas.
 */
export function SiteBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#f7fafe]"
    >
      {/* Soft colour washes */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(45% 40% at 0% 15%, rgba(22,139,255,0.09), transparent 70%), radial-gradient(40% 45% at 100% 45%, rgba(124,140,255,0.09), transparent 70%), radial-gradient(50% 40% at 40% 100%, rgba(255,150,27,0.06), transparent 70%)',
        }}
      />

      {/* Primary centered-right SAN logo watermark */}
      <img
        src="/san-logo.png"
        alt=""
        width={3122}
        height={1280}
        className="absolute -right-24 top-1/2 w-[560px] max-w-[78vw] -translate-y-1/2 -rotate-6 select-none opacity-[0.065] mix-blend-multiply sm:w-[700px] lg:right-[-4%] lg:w-[820px]"
      />

      {/* Subtle geometric interlocking diamond emblem mirroring SAN mark (bottom-left) */}
      <svg
        viewBox="0 0 260 260"
        fill="none"
        className="absolute -bottom-24 -left-24 h-[340px] w-[340px] opacity-[0.06] sm:h-[440px] sm:w-[440px]"
      >
        <path
          d="M130 22L222 114L178 158L130 110L82 158L38 114L130 22Z"
          stroke="#061a36"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M130 238L38 146L82 102L130 150L178 102L222 146L130 238Z"
          stroke="#0756b8"
          strokeWidth="12"
          strokeLinejoin="round"
        />
      </svg>

      {/* Secondary faint diamond mark (top-left, opposite side of logo) */}
      <svg
        viewBox="0 0 260 260"
        fill="none"
        className="absolute -left-14 top-28 hidden h-[220px] w-[220px] opacity-[0.04] lg:block"
      >
        <rect
          x="65"
          y="65"
          width="130"
          height="130"
          transform="rotate(45 130 130)"
          stroke="#0756b8"
          strokeWidth="4"
        />
        <rect
          x="88"
          y="88"
          width="84"
          height="84"
          transform="rotate(45 130 130)"
          stroke="#0a8fc9"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  )
}
