import { useState } from 'react'

interface Props {
  src: string
  alt: string
  width: number
  height: number
  cut?: boolean
  eager?: boolean
  rounded?: boolean
  className?: string
}

// One opposite pair of corners cut at 45 degrees, echoing the logo's folded band.
const CUT =
  'polygon(0 0, calc(100% - 44px) 0, 100% 44px, 100% 100%, 44px 100%, 0 calc(100% - 44px))'

export function PhotoFrame({ src, alt, width, height, cut, eager, rounded = true, className = '' }: Props) {
  const [failed, setFailed] = useState(false)
  const style = { aspectRatio: `${width} / ${height}`, clipPath: cut ? CUT : undefined }
  return (
    <div
      className={`w-full overflow-hidden bg-pale shadow-[0_18px_45px_rgba(7,20,38,0.12)] ${
        !cut && rounded ? 'rounded-2xl' : ''
      } ${className}`}
      style={style}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy to-blue p-4 text-center text-sm text-white/80"
        >
          {alt}
        </div>
      ) : (
        <img
          src={`/images/${src}`}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  )
}
