/** Fixed, plain background behind every public page: very soft colour washes, no logos or shapes. */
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
    </div>
  )
}
