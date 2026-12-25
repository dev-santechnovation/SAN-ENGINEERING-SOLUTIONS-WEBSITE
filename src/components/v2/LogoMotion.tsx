// The SAN mark traced from public/san-mark.png (512 x 512). The lower piece is the upper one turned round.
const TOP = 'M254 5 L442 176 L393 230 L256 107 L178 193 Q160 212 162 218 Q162 225 173 235 L248 303 L202 353 L108 268 Q87 248 87 221 Q88 186 122 151 Z'
const BOTTOM = 'M258 507 L70 333 L120 278 L257 403 L340 312 Q351 300 350 293 Q350 286 337 274 L264 207 L312 155 L404 240 Q425 260 425 290 Q424 322 391 355 Z'

/** Home intro: the two halves of the logo draw themselves, fill, lock together and breathe, then start again. */
export function LogoMotion() {
  return (
    <div className="logo-motion">
      <span className="logo-motion__ring" />
      <span className="logo-motion__ring logo-motion__ring--late" />
      <svg viewBox="0 0 512 512" className="relative w-full overflow-visible">
        <g className="logo-motion__top">
          <path d={TOP} pathLength={1} fill="#2a66c4" stroke="#7fb2ff" />
        </g>
        <g className="logo-motion__bottom">
          <path d={BOTTOM} pathLength={1} fill="#139be6" stroke="#6fe3ff" />
        </g>
      </svg>
      <p className="logo-motion__name">
        <strong>SAN</strong>
        <span>ENGINEERING SOLUTIONS</span>
      </p>
    </div>
  )
}
