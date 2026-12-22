import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '../components/Button'
import { MotionList, MotionItem } from '../components/ui/MotionList'

const QUICK_LINKS = [
  { num: '01', title: 'Engineering Services', desc: 'CAD, CAE, product development & data conversion', to: '/engineering-services' },
  { num: '02', title: 'Workforce Solutions', desc: 'Permanent, contract, C2H, ODC & RPO hiring', to: '/staffing-solutions' },
  { num: '03', title: 'Training & Development', desc: 'Industry-ready CAD, VLSI & embedded tracks', to: '/training-services' },
  { num: '04', title: 'All 13 Industries', desc: 'Automotive, aerospace, heavy machinery & IT', to: '/industries' },
] as const

function GearIcon({ size = 120, teeth = 10, className = '' }: { size?: number; teeth?: number; className?: string }) {
  const cx = 60
  const cy = 60
  const rOuter = 50
  const rInner = 40
  const rHole = 18
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const a1 = ((i * 2) / (teeth * 2)) * Math.PI * 2
    const a2 = ((i * 2 + 0.55) / (teeth * 2)) * Math.PI * 2
    const a3 = ((i * 2 + 1) / (teeth * 2)) * Math.PI * 2
    const a4 = ((i * 2 + 1.55) / (teeth * 2)) * Math.PI * 2
    const pt = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`
    d += `${i === 0 ? 'M' : 'L'}${pt(rInner, a1)} L${pt(rOuter, a2)} L${pt(rOuter, a3)} L${pt(rInner, a4)} `
  }
  d += 'Z'
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <path d={d} stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={rHole} stroke="currentColor" strokeWidth="3.5" />
      <circle cx={cx} cy={cy} r={6} fill="currentColor" opacity="0.45" />
    </svg>
  )
}

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found / SAN Engineering Solutions'
  }, [])
  return (
    <>
      <section className="on-navy relative isolate overflow-hidden bg-navy pb-16 pt-36 text-white lg:pb-24">
        <div aria-hidden="true" className="blueprint-overlay absolute inset-0 -z-10 opacity-30" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1 bg-blue" />

        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.14em] text-cyan">
              <span aria-hidden="true" className="h-[2px] w-7 bg-amber" />
              Error 404
            </p>
            <h1 className="hero-h1 mt-4 !text-white">
              Looks like this part is <span className="border-b-4 border-amber pb-0.5">missing.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/82">
              Let&apos;s get you back on the right path. The page may have moved or the URL could be mistyped.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/" variant="amber">Return to Homepage</Button>
              <Button to="/engineering-services" variant="glass">Explore Services</Button>
              <Button to="/contact-us" variant="glass">Contact Support</Button>
            </div>
          </div>

          <div className="relative flex min-h-[240px] items-center justify-center lg:col-span-5">
            <div className="relative h-64 w-72">
              <GearIcon size={172} teeth={12} className="gear-spin absolute left-0 top-0 text-amber" />
              <GearIcon size={120} teeth={8} className="gear-spin-reverse absolute bottom-0 right-0 text-cyan" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <p className="eyebrow">Quick Navigation</p>
          <MotionList className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_LINKS.map((item) => (
              <MotionItem key={item.to}>
                <Link
                  to={item.to}
                  className="group card-lift flex h-full flex-col rounded-[6px] border border-rule border-t-4 border-t-navy bg-white p-6 hover:border-t-blue"
                >
                  <span className="font-mono text-xs font-bold text-blue">{item.num}</span>
                  <h2 className="mt-2 !text-lg font-bold text-ink group-hover:text-blue">{item.title}</h2>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-steel">{item.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-navy group-hover:text-blue">
                    Open
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>
    </>
  )
}
