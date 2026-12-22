import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Menu, X, Search, Compass, Layers, ShieldCheck, ArrowLeftRight } from 'lucide-react'
import { primaryCta } from '../content/site'
import { allIndustries } from '../content/sanData'
import { Button } from './Button'
import { MagneticButton } from './ui/MagneticButton'
import { CommandSearch } from './ui/CommandSearch'

const ENGINEERING_MENU = [
  { icon: Compass, label: 'Engineering Services', desc: 'CAD, CAM, CAE, embedded & PLM', to: '/engineering-services' },
  { icon: Layers, label: 'Product Development', desc: 'Concept, CAD, CAE, VAVE & GD&T', to: '/product-development' },
  { icon: ShieldCheck, label: 'Design & Support', desc: 'Castings, sheetmetal, harness & QA', to: '/design-support' },
  { icon: ArrowLeftRight, label: 'Data Conversion', desc: '2D-to-3D migration & data clean-up', to: '/data-conversion' },
] as const

const TOP_NAV = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about-us' },
  { label: 'Engineering', to: '/engineering-services', kind: 'engineering' as const },
  { label: 'Workforce', to: '/staffing-solutions' },
  { label: 'Training', to: '/training-services' },
  { label: 'Industries', to: '/industries', kind: 'industries' as const },
  { label: 'Careers', to: '/careers' },
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const onContactPage = useLocation().pathname.replace(/\/$/, '') === '/contact-us'
  const [hovered, setHovered] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((s) => !s)
      } else if (e.key === 'Escape') {
        setHovered(null)
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const dropdownMotion = {
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? { opacity: 0 } : { opacity: 0, y: 4 },
    transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const },
  }

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[14.5px] font-semibold whitespace-nowrap transition-colors duration-200 hover:text-blue ${
      isActive
        ? 'text-blue font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-amber'
        : 'text-ink'
    }`

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-rule transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 shadow-[0_6px_24px_rgba(7,20,38,0.08)] backdrop-blur-md'
            : 'bg-white'
        }`}
      >
        <div
          className={`wrap flex items-center justify-between gap-4 transition-[height] duration-200 ${
            scrolled ? 'h-[68px]' : 'h-[76px]'
          }`}
        >
          <Link to="/" aria-label="SAN Engineering Solutions, home" className="shrink-0">
            <img
              src="/san-logo.png"
              alt="SAN Engineering Solutions"
              width={3122}
              height={1280}
              className={`w-auto transition-all duration-200 ${scrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11'}`}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-4 nav:flex xl:gap-6">
            {TOP_NAV.map((item) =>
              'kind' in item && item.kind === 'engineering' ? (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setHovered(item.to)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <NavLink
                    to={item.to}
                    className={(s) => `${linkCls(s)} inline-flex items-center gap-1`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        hovered === item.to ? 'rotate-180 text-blue' : 'text-steel/70'
                      }`}
                    />
                  </NavLink>
                  <AnimatePresence>
                    {hovered === item.to && (
                      <motion.div
                        {...dropdownMotion}
                        className="absolute left-0 top-full z-50 w-80 pt-2.5"
                      >
                        <div className="overflow-hidden rounded-[6px] border border-rule bg-white p-1.5 shadow-[0_20px_44px_rgba(7,20,38,0.14)]">
                          <div className="mb-1 h-[2px] w-full bg-amber" />
                          {ENGINEERING_MENU.map((sub) => (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              onClick={() => setHovered(null)}
                              className="group flex items-start gap-3 rounded-[4px] px-3 py-2.5 transition hover:bg-slate-bg"
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-pale text-blue transition group-hover:bg-blue group-hover:text-white">
                                <sub.icon className="h-4 w-4" />
                              </span>
                              <span>
                                <span className="block text-sm font-bold text-ink group-hover:text-blue">
                                  {sub.label}
                                </span>
                                <span className="mt-0.5 block text-xs text-steel">{sub.desc}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : 'kind' in item && item.kind === 'industries' ? (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setHovered(item.to)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <NavLink
                    to={item.to}
                    className={(s) => `${linkCls(s)} inline-flex items-center gap-1`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        hovered === item.to ? 'rotate-180 text-blue' : 'text-steel/70'
                      }`}
                    />
                  </NavLink>
                  <AnimatePresence>
                    {hovered === item.to && (
                      <motion.div
                        {...dropdownMotion}
                        className="absolute right-0 top-full z-50 w-[520px] pt-2.5"
                      >
                        <div className="overflow-hidden rounded-[6px] border border-rule bg-white shadow-[0_22px_48px_rgba(7,20,38,0.16)]">
                          <div className="h-[2px] w-full bg-amber" />
                          <div className="p-4">
                            <div className="mb-3 flex items-center justify-between border-b border-rule pb-2.5">
                              <Link
                                to="/industries"
                                onClick={() => setHovered(null)}
                                className="text-xs font-bold uppercase tracking-wider text-navy hover:text-blue"
                              >
                                All 13 Industries Explorer →
                              </Link>
                              <Link
                                to="/heavy-machinery"
                                onClick={() => setHovered(null)}
                                className="text-xs font-bold text-blue hover:text-amber"
                              >
                                Heavy Machinery →
                              </Link>
                            </div>
                            <ul className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                              {allIndustries.map((ind, idx) => (
                                <li key={ind.slug}>
                                  <Link
                                    to={ind.slug === 'heavy-engineering' ? '/heavy-machinery' : `/industries#${ind.slug}`}
                                    onClick={() => setHovered(null)}
                                    className="flex items-center gap-2 rounded-[4px] px-2.5 py-2 text-[13px] font-medium text-ink transition hover:bg-slate-bg hover:text-blue"
                                  >
                                    <span className="font-mono text-[10px] text-steel/70">
                                      {String(idx + 1).padStart(2, '0')}
                                    </span>
                                    <span>{ind.name}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end={'end' in item ? item.end : false} className={linkCls}>
                  {item.label}
                </NavLink>
              ),
            )}

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="flex h-10 w-10 items-center justify-center rounded-[5px] border border-rule bg-slate-bg text-ink transition hover:border-blue hover:text-blue"
            >
              <Search className="h-4 w-4" />
            </button>

            {!onContactPage && (
              <MagneticButton strength={0.18}>
                <Button to={primaryCta.to} variant="amber" className="!min-h-[44px] !px-5 !text-[14px]">
                  Discuss Your Project
                </Button>
              </MagneticButton>
            )}
          </nav>

          <div className="flex items-center gap-2 nav:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="flex h-11 w-11 items-center justify-center rounded-[5px] border border-rule bg-white text-ink transition hover:bg-slate-bg"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-[5px] border border-rule bg-white text-ink transition hover:bg-slate-bg"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={reduce ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100vh-76px)] overflow-y-auto border-b border-rule bg-white shadow-xl nav:hidden"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest('a')) setOpen(false)
              }}
            >
              <div className="wrap flex flex-col py-4">
                {TOP_NAV.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    className="border-b border-rule/80"
                  >
                    <NavLink
                      to={item.to}
                      end={'end' in item ? item.end : false}
                      className={(s) => `${linkCls(s)} flex min-h-12 items-center`}
                    >
                      {item.label}
                    </NavLink>
                    {'kind' in item && item.kind === 'engineering' && (
                      <div className="mb-3 ml-3 flex flex-col border-l border-rule pl-4">
                        {ENGINEERING_MENU.slice(1).map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className="flex min-h-10 items-center text-sm text-steel hover:text-blue"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                    {'kind' in item && item.kind === 'industries' && (
                      <div className="mb-3 ml-3 grid grid-cols-1 gap-0.5 border-l border-rule pl-4 sm:grid-cols-2">
                        {allIndustries.map((ind) => (
                          <Link
                            key={ind.slug}
                            to={ind.slug === 'heavy-engineering' ? '/heavy-machinery' : `/industries#${ind.slug}`}
                            className="flex min-h-9 items-center text-sm text-steel hover:text-blue"
                          >
                            {ind.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
                {!onContactPage && (
                  <Button to={primaryCta.to} variant="amber" className="mt-5 w-full">
                    Discuss Your Project
                  </Button>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
