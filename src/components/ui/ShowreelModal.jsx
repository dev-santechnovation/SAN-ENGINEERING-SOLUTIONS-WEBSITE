import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X, Film } from 'lucide-react'
import { SHOWREEL_TRACKS } from '../../content/showreelTracks'

/**
 * Full-screen responsive video showreel popup modal.
 */
/**
 * @param {{
 *   open: boolean,
 *   initialTrack?: string,
 *   onClose: () => void,
 * }} props
 */
export function ShowreelModal({ open, initialTrack = 'showreel', onClose }) {
  const reduce = useReducedMotion()
  const [trackId, setTrackId] = useState(initialTrack)
  const [lastOpen, setLastOpen] = useState(open)

  if (open !== lastOpen) {
    setLastOpen(open)
    if (open) setTrackId(initialTrack)
  }

  const track = SHOWREEL_TRACKS.find((t) => t.id === trackId) ?? SHOWREEL_TRACKS[0]

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="SAN Engineering Solutions video showreel"
        >
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-midnight/85 backdrop-blur-sm"
          />

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.9, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[8px] border border-white/20 bg-navy text-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)]"
          >
            <div aria-hidden="true" className="h-1 w-full bg-amber" />

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-[5px] bg-blue text-white">
                  <Film className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan">
                    Company Showreel
                  </p>
                  <h2 className="!text-base font-bold !text-white sm:!text-lg">{track.title}</h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close showreel"
                className="flex h-10 w-10 items-center justify-center rounded-[5px] border border-white/25 text-white transition hover:border-white hover:bg-white hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-black">
              <video
                key={track.src}
                src={track.src}
                poster={track.poster}
                controls
                autoPlay
                playsInline
                className="aspect-video w-full"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-midnight px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap gap-2">
                {SHOWREEL_TRACKS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTrackId(t.id)}
                    className={`rounded-[4px] border px-3.5 py-1.5 text-xs font-bold transition ${
                      t.id === trackId
                        ? 'border-amber bg-amber text-white'
                        : 'border-white/25 bg-white/5 text-white/80 hover:border-white hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-white/55">Press Esc to close</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
