import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Sparkles } from 'lucide-react'

interface Chapter {
  id: string
  label: string
  video: string
  poster: string
  caption: string
  stat: string
}

const CHAPTERS: Chapter[] = [
  {
    id: 'reel',
    label: 'Full Showreel',
    video: '/videos/san-showreel.mp4',
    poster: '/images/hero-drawing-to-machine.webp',
    caption: 'From CAD concept & CAE simulation to production-ready machines.',
    stat: '9 Industries · 257+ Engineers',
  },
  {
    id: 'automotive',
    label: 'EV & Aerospace',
    video: '/videos/san-automotive-aero.mp4',
    poster: '/images/industry-automotive.webp',
    caption: 'Next-gen electric vehicle chassis, turbofan structures & automated robotics.',
    stat: 'CATIA · ANSYS · ADAS',
  },
  {
    id: 'heavy',
    label: 'Heavy & Energy',
    video: '/videos/san-heavy-energy.mp4',
    poster: '/images/industry-mining-and-construction.webp',
    caption: 'High-payload mining machinery, locomotives, offshore wind & defence systems.',
    stat: 'NPD · CPD · Digital Twin',
  },
]

/**
 * Interactive cinematic HTML5 Video Showreel Player with real MP4 playback,
 * chapter switching, smooth progress indicator, and ambient autoplay.
 */
export function VideoShowreel() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)
  const [progress, setProgress] = useState(0)
  const [videoReady, setVideoReady] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const chapter = CHAPTERS[active]

  const playingRef = useRef(playing)
  useEffect(() => {
    playingRef.current = playing
  }, [playing])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.load()
    if (playingRef.current) {
      v.play().catch(() => {})
    }
  }, [active])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().catch(() => {})
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !muted
    setMuted(!muted)
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#071426] shadow-[0_32px_90px_rgba(7,20,38,0.65)]">
      {/* Top video viewport */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050d1a]">
        <video
          ref={videoRef}
          key={chapter.id}
          src={chapter.video}
          poster={chapter.poster}
          autoPlay
          muted={muted}
          loop
          playsInline
          onCanPlay={() => setVideoReady(true)}
          onTimeUpdate={(e) => {
            const v = e.currentTarget
            if (v.duration) setProgress((v.currentTime / v.duration) * 100)
          }}
          className={`h-full w-full object-cover transition-opacity duration-700 ${videoReady ? 'opacity-100' : 'opacity-90'}`}
        />

        {/* Subtle cinematic vignette & scan grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/95 via-[#071426]/15 to-[#071426]/35"
        />
        <div aria-hidden="true" className="scanline-overlay pointer-events-none absolute inset-0 opacity-20" />

        {/* Live badge top-left */}
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-sky-400/35 bg-[#071426]/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky-200 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-sky-400" />
          Engineering Reel · HD
        </div>

        {/* Stat badge top-right */}
        <div className="hidden sm:block absolute right-5 top-5 rounded-full border border-white/15 bg-[#071426]/70 px-4 py-1.5 text-xs font-semibold tracking-wider text-white/90 backdrop-blur-md">
          {chapter.stat}
        </div>

        {/* Center play toggle overlay on pause */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause engineering showreel' : 'Play engineering showreel'}
          className={`absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/70 text-white shadow-[0_0_50px_rgba(0,122,195,0.75)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-blue ${
            playing ? 'opacity-0 hover:opacity-100 focus:opacity-100' : 'opacity-100'
          }`}
        >
          {playing ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 translate-x-0.5" />}
        </button>

        {/* Bottom caption & controls bar */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-lg font-semibold text-white sm:text-2xl">{chapter.caption}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-blue"
                aria-label={playing ? 'Pause video' : 'Play video'}
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-blue"
                aria-label={muted ? 'Unmute video' : 'Mute video'}
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Live animated progress bar */}
          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue via-sky-400 to-cyan-200 transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Chapter selector strip */}
      <div className="grid divide-y divide-white/10 bg-[#0a1a33] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {CHAPTERS.map((c, i) => {
          const on = i === active
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setActive(i)
                setPlaying(true)
              }}
              className={`group flex items-center gap-4 p-4 text-left transition-all duration-300 ${
                on ? 'bg-navy/90 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-white/15">
                <img src={c.poster} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                {on && <span className="absolute inset-0 ring-2 ring-inset ring-sky-400 rounded-lg" />}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-sky-300">
                  0{i + 1} · {on ? 'Now Playing' : 'Watch'}
                </p>
                <p className="truncate text-sm font-semibold">{c.label}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
