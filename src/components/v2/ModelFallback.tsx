export function ModelFallback({ reason, onLoad }: { reason?: string; onLoad?: () => void }) {
  return (
    <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#0f2d57_0%,#06152b_70%)] text-white">
      <img src="/images/hero-drawing-to-machine-wireframe.webp" alt="Wireframe engineering drawing of a machine, shown as a still image in place of the interactive 3D model" loading="lazy" className="h-[320px] w-full object-cover opacity-60 sm:h-[460px]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-navy/55 p-6 text-center">
        <p className="mono-label text-cyan">Interactive 3D · illustrative gearbox</p>
        {reason && <p className="max-w-md text-sm text-white/80">{reason}</p>}
        {onLoad && <button type="button" onClick={onLoad} className="cta cta--primary">Launch interactive model</button>}
      </div>
    </div>
  )
}
