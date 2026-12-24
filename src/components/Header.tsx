import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Menu, X, Search, Compass, Layers, ShieldCheck, ArrowLeftRight, ArrowRight, Users } from 'lucide-react'
import { primaryCta } from '../content/site'
import { Button } from './Button'
import { MagneticButton } from './ui/MagneticButton'
import { CommandSearch } from './ui/CommandSearch'
import { useSiteContent } from '../lib/siteContent'
import { getLenis } from '../motion/MotionProvider'

const ENGINEERING_MENU = [
  { icon: Compass, label: 'Engineering Services', desc: 'CAD, CAM, CAE, embedded & PLM', to: '/engineering-services', img: 'home-cad-workstation.webp' },
  { icon: Layers, label: 'Product Development', desc: 'Concept, CAD, CAE, VAVE & GD&T', to: '/product-development', img: 'office-coimbatore-hall.webp' },
  { icon: ShieldCheck, label: 'Design & Support', desc: 'Castings, sheetmetal, harness & QA', to: '/design-support', img: 'home-cad-workstation.webp' },
  { icon: ArrowLeftRight, label: 'Data Conversion', desc: '2D-to-3D migration & data clean-up', to: '/data-conversion', img: 'industry-aerospace.webp' },
  { icon: Users, label: 'Offshore Development Centre (ODC)', desc: 'Dedicated engineering teams for your projects', to: '/odc', img: 'workforce.webp' },
] as const

const TOP_NAV = [
  { label: 'About', to: '/about-us' },
  { label: 'Engineering', to: '/engineering-services', kind: 'eng' as const },
  { label: 'Workforce', to: '/staffing-solutions' },
  { label: 'Training', to: '/training-services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Our Work', to: '/products', kind: 'work' as const },
  { label: 'Careers', to: '/careers' },
] as const

const WORK_MENU = [
  { label: 'Products', desc: 'Software we have built: HRMS, job portal, ATS and LMS', to: '/products', img: 'product-ccai-ats.webp' },
  { label: 'Projects', desc: 'Engineering work delivered for clients', to: '/projects', img: 'industry-agriculture-machinery.webp' },
] as const

export function Header() {
  // Blogs appears only when switched on in /admin
  const { blog } = useSiteContent()
  const nav = blog.enabled ? [...TOP_NAV.slice(0, -1), { label: 'Blogs', to: '/blogs' } as const, ...TOP_NAV.slice(-1)] : TOP_NAV
  const { pathname } = useLocation()
  const onContactPage = pathname.replace(/\/$/, '') === '/contact-us'
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menu, setMenu] = useState<'eng' | 'work' | null>(null)
  const [prev, setPrev] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const burger = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  // shrink and shadow on scroll, and scroll-direction-aware hide/show
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, menu])

  useEffect(() => { setMenu(null); setOpen(false); setHidden(false) }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen((s) => !s) }
      else if (e.key === 'Escape') { setMenu(null); if (open) { setOpen(false); burger.current?.focus() } }
    }
    const onDown = (e: PointerEvent) => { if (menu && headerRef.current && !headerRef.current.contains(e.target as Node)) setMenu(null) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown) }
  }, [open, menu])

  // lock page scroll under the mobile overlay
  useEffect(() => {
    if (!open) return
    getLenis()?.stop()
    const prevOv = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { getLenis()?.start(); document.body.style.overflow = prevOv }
  }, [open])

  const openMenu = (m: 'eng' | 'work') => { window.clearTimeout(closeTimer.current); setMenu(m); setPrev(0) }
  const scheduleClose = () => { window.clearTimeout(closeTimer.current); closeTimer.current = window.setTimeout(() => setMenu(null), 140) }

  const linkCls = 'relative inline-flex items-center gap-1 py-2 text-[15px] font-semibold tracking-[.005em] text-ink transition-colors duration-200 hover:text-blue'

  const navLabel = (label: string) => ({ isActive }: { isActive: boolean }) => (
    <>
      <span className={isActive ? 'text-blue' : ''}>{label}</span>
      {isActive && <motion.span layoutId="nav-indicator" className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-amber" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
    </>
  )

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow,backdrop-filter] duration-300 ${hidden ? '-translate-y-full' : 'translate-y-0'} ${
          scrolled || menu ? 'bg-white shadow-[0_10px_30px_rgba(5,14,28,.14)]' : 'bg-white border-b border-rule'
        }`}
      >
        <div className={`wrap flex items-center justify-between gap-4 transition-[height] duration-300 ${scrolled ? 'h-[64px]' : 'h-[76px]'}`}>
          <Link to="/" aria-label="SAN Engineering Solutions, home" className="shrink-0">
            <span className="inline-flex items-center py-1"><img src="/san-logo-color.webp" alt="SAN Engineering Solutions" width={720} height={295} className={`w-auto transition-all duration-300 ${scrolled ? 'h-11 sm:h-[52px]' : 'h-12 sm:h-[60px]'}`} /></span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-5 nav:flex 2xl:gap-7">
            {nav.map((item) =>
              'kind' in item ? (
                <div key={item.to} className="relative flex items-center" onMouseEnter={() => openMenu(item.kind)}>
                  <NavLink to={item.to} className={linkCls}>{({ isActive }) => navLabel(item.label)({ isActive: isActive || (item.kind === 'work' && pathname.startsWith('/projects')) })}</NavLink>
                  <button
                    type="button"
                    aria-label={`${item.label} menu`}
                    aria-expanded={menu === item.kind}
                    aria-controls={`mega-${item.kind}`}
                    onClick={() => (menu === item.kind ? setMenu(null) : openMenu(item.kind))}
                    className="ml-0.5 p-1 text-steel hover:text-blue"
                  >
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${menu === item.kind ? 'rotate-180 text-amber' : ''}`} />
                  </button>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} className={linkCls} onMouseEnter={() => setMenu(null)}>{navLabel(item.label)}</NavLink>
              ),
            )}
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search site (Ctrl+K)" title="Search (Ctrl+K)" className="flex h-10 items-center gap-2 border border-rule px-3 text-steel transition hover:border-blue hover:text-blue">
              <Search className="h-4 w-4" /><span className="mono-label hidden text-[12px] 2xl:inline">Ctrl K</span>
            </button>
            {!onContactPage && (
              <MagneticButton strength={0.18}>
                <Button to={primaryCta.to} variant="amber" className="!min-h-[44px] !px-5 !text-[15px]">Discuss Your Project</Button>
              </MagneticButton>
            )}
          </nav>

          <div className="flex items-center gap-2 nav:hidden">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search site" className="flex h-11 w-11 items-center justify-center border border-rule text-ink"><Search className="h-[18px] w-[18px]" /></button>
            <button ref={burger} type="button" className="flex h-11 w-11 items-center justify-center border border-rule text-ink" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* ---------- editorial mega menus ---------- */}
        <AnimatePresence>
          {menu && (
            <motion.div
              key={menu}
              id={`mega-${menu}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-t border-rule bg-white shadow-[0_24px_40px_rgba(5,14,28,.14)] nav:block"
            >
              <div className="wrap grid grid-cols-12 gap-8 py-8">
                {menu === 'eng' ? (
                  <>
                    <ul className="col-span-5 space-y-1">
                      {ENGINEERING_MENU.map((s, i) => (
                        <li key={s.to}>
                          <Link to={s.to} onMouseEnter={() => setPrev(i)} onFocus={() => setPrev(i)} className={`group flex items-start gap-4 border-l-2 px-4 py-3 transition ${prev === i ? 'border-amber bg-tint-blue' : 'border-transparent hover:bg-tint-blue'}`}>
                            <s.icon className="mt-1 h-5 w-5 text-blue" aria-hidden="true" />
                            <span><span className="block font-display text-lg font-bold text-ink">{s.label}</span><span className="block text-sm text-steel">{s.desc}</span></span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="relative col-span-7 aspect-[16/6.2] overflow-hidden border border-rule">
                      <AnimatePresence initial={false}>
                        <motion.img key={prev} src={`/images/${ENGINEERING_MENU[prev].img}`} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} exit={{ opacity: 1 }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }} />
                      </AnimatePresence>
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 to-transparent" />
                      <Link to={ENGINEERING_MENU[prev].to} className="absolute bottom-4 left-5 inline-flex items-center gap-2 font-display text-xl font-bold text-white hover:text-amber">{ENGINEERING_MENU[prev].label}<ArrowRight className="h-5 w-5" /></Link>
                    </div>
                  </>
                ) : (
                  <>
                    {WORK_MENU.map((w) => (
                      <Link key={w.to} to={w.to} className="group col-span-6 flex items-center gap-5 rounded-[14px] border border-rule p-4 transition hover:border-blue hover:bg-tint-blue">
                        <img src={`/images/${w.img}`} alt="" className="h-24 w-40 shrink-0 rounded-[8px] object-cover" />
                        <span><span className="block font-display text-xl font-bold text-ink group-hover:text-blue">{w.label}</span><span className="block text-sm text-steel">{w.desc}</span></span>
                      </Link>
                    ))}
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ---------- full-screen mobile navigation ---------- */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at calc(100% - 38px) 38px)' }}
            animate={reduce ? { opacity: 1 } : { clipPath: 'circle(150% at calc(100% - 38px) 38px)' }}
            exit={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at calc(100% - 38px) 38px)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[49] overflow-y-auto bg-white pt-[88px] nav:hidden"
            onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setOpen(false) }}
          >
            <div className="wrap pb-12">
              {nav.map((item, idx) => (
                <motion.div key={item.to} initial={reduce ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + idx * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="border-b border-rule">
                  <NavLink to={item.to} className={({ isActive }) => `flex min-h-[58px] items-center gap-4 font-display text-[1.9rem] font-extrabold tracking-tight ${isActive ? 'text-blue' : 'text-ink'}`}>
                    <span className="mono-label text-[12px] text-blue">{String(idx + 1).padStart(2, '0')}</span>{item.label}
                  </NavLink>
                  {'kind' in item && item.kind === 'eng' && (
                    <div className="mb-3 ml-9 flex flex-col">{ENGINEERING_MENU.slice(1).map((s) => <Link key={s.to} to={s.to} className="flex min-h-10 items-center text-[15px] text-steel">{s.label}</Link>)}</div>
                  )}
                  {'kind' in item && item.kind === 'work' && (
                    <div className="mb-3 ml-9 flex flex-col">{WORK_MENU.map((w) => <Link key={w.to} to={w.to} className="flex min-h-10 items-center text-[15px] text-steel">{w.label}</Link>)}</div>
                  )}
                </motion.div>
              ))}
              {!onContactPage && <Button to={primaryCta.to} variant="amber" className="mt-8 w-full">Discuss Your Project</Button>}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
