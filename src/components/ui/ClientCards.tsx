import { getClientLogo } from '../../content/clientLogos'
import { allClientNames, clientDeployments, type ClientDeployment } from '../../content/sanData'

// The deployment table and the logo list spell some names differently, so match on the logo they share.
const keyOf = (name: string) => getClientLogo(name)?.src ?? name

const deployments = new Map(clientDeployments.map((d) => [keyOf(d.client), d]))
const order = [...deployments.keys()]
const rank = (name: string) => {
  const i = order.indexOf(keyOf(name))
  return i < 0 ? order.length : i
}
// Clients with a deployment record come first, in the record's order.
const clients = [...allClientNames].sort((a, b) => rank(a) - rank(b))

/** Fades and lifts in as the card finishes turning; `delay` staggers the lines. */
const rise =
  'translate-y-3 opacity-0 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 motion-reduce:transition-none'
const delay = (i: number) => ({ transitionDelay: `${380 + i * 80}ms` })

function Logo({ name, className }: { name: string; className: string }) {
  const logo = getClientLogo(name)
  if (!logo) return <span className="font-display text-xl font-extrabold text-navy">{name}</span>
  return <img src={logo.src} alt="" loading="lazy" className={`object-contain ${logo.darken ? 'brightness-0' : ''} ${className}`} />
}

function Stat({ label, value, i }: { label: string; value: string; i: number }) {
  return (
    <div className={rise} style={delay(i)}>
      <dt className="text-[12px] font-semibold uppercase tracking-wider text-white/80">{label}</dt>
      <dd className="num mt-1 font-display text-xl font-extrabold text-white">{value}</dd>
    </div>
  )
}

/** Both faces sit on top of each other; only the one turned towards the viewer shows. */
const face = 'absolute inset-0 overflow-hidden rounded-[8px] border [backface-visibility:hidden] [-webkit-backface-visibility:hidden]'
const spring = 'transition-transform duration-700 ease-[cubic-bezier(.34,1.4,.5,1)] motion-reduce:transition-none'

function Card({ name, record }: { name: string; record?: ClientDeployment }) {
  const logo = getClientLogo(name)
  const title = record?.client ?? name
  return (
    <li tabIndex={0} className="group relative h-[230px] rounded-[8px] outline-offset-4 [perspective:1100px] hover:z-10 focus:z-10">
      {/* the whole card turns over; the list item stays still so the pointer never slips off */}
      <div className={`relative h-full w-full [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)] ${spring}`}>
        {/* front: the logo, twisting away */}
        <div className={`${face} border-rule bg-white`}>
          <div className={`flex h-full flex-col items-center justify-center gap-4 px-7 group-hover:[transform:rotate(-14deg)_scale(.8)] group-focus:[transform:rotate(-14deg)_scale(.8)] ${spring}`}>
            <Logo name={name} className={logo?.withLabel ? 'h-16 w-16' : 'max-h-[84px] w-full max-w-[210px]'} />
            {logo?.withLabel && <span className="font-display text-lg font-extrabold text-navy">{logo.label ?? name}</span>}
          </div>
        </div>

        {/* back: the details, untwisting into place */}
        <div className={`${face} border-blue bg-navy shadow-[0_22px_40px_-22px_rgba(7,25,51,.6)] [transform:rotateY(180deg)]`}>
          <div className={`flex h-full flex-col justify-between p-5 [transform:rotate(14deg)_scale(.8)] group-hover:[transform:none] group-focus:[transform:none] ${spring}`}>
            <div className={`flex items-center gap-3 ${rise}`} style={delay(0)}>
              <span className="flex h-12 w-20 shrink-0 items-center justify-center rounded-[4px] bg-white p-1.5">
                {logo ? <Logo name={name} className="max-h-full max-w-full" /> : <span className="text-[13px] font-bold text-navy">{name.slice(0, 3)}</span>}
              </span>
              <h3 className="text-[15px] font-bold leading-snug !text-white">{title}</h3>
            </div>

            {record ? (
              <>
                <p className={`text-sm text-white/75 ${rise}`} style={delay(1)}>
                  Supporting since <span className="num font-bold text-amber">{record.since}</span>
                </p>
                <dl className="grid grid-cols-2 gap-3 border-t border-white/15 pt-3">
                  <Stat label="TP Candidates" value={record.tp} i={2} />
                  <Stat label="FT Candidates" value={record.ft} i={3} />
                </dl>
              </>
            ) : (
              <p className={`border-t border-white/15 pt-3 text-sm text-white/75 ${rise}`} style={delay(1)}>
                Client organization
              </p>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

/** One card per client: logo at rest, company and deployment details on hover, keyboard focus or tap. */
export function ClientCards() {
  return (
    <ul className="mt-8 flex flex-wrap justify-center gap-4 [&>li]:w-full sm:[&>li]:w-[calc(50%-0.5rem)] lg:[&>li]:w-[calc(33.333%-0.67rem)] xl:[&>li]:w-[calc(25%-0.75rem)]">
      {clients.map((n) => (
        <Card key={n} name={n} record={deployments.get(keyOf(n))} />
      ))}
    </ul>
  )
}
