import { useSiteContent } from '../../lib/siteContent'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Search, X, ArrowRight, Compass, Briefcase, Factory, GraduationCap, FileText } from 'lucide-react'
import { allIndustries, staffingModels } from '../../content/sanData'

const BASE_ITEMS = [
  { group: 'Pages', label: 'Home', desc: 'Engineering Solutions. Powered by People.', to: '/', icon: FileText },
  { group: 'Pages', label: 'About Us', desc: 'Company story, vision, mission, offices & milestones', to: '/about-us', icon: FileText },
  { group: 'Pages', label: 'Engineering Services', desc: 'CAD, CAM, CAE, embedded, manufacturing & PLM', to: '/engineering-services', icon: Compass },
  { group: 'Pages', label: 'Product Development', desc: 'Concept, CAD, CAE, VAVE, drawings & GD&T', to: '/engineering-services#product-development', icon: Compass },
  { group: 'Pages', label: 'Design & Support', desc: 'Castings, sheetmetal, harnesses, hydraulics & QA', to: '/engineering-services#design-support', icon: Compass },
  { group: 'Pages', label: 'Data Conversion', desc: '2D-to-3D parametric rebuild & legacy CAD migration', to: '/engineering-services#data-conversion', icon: Compass },
  { group: 'Pages', label: 'Workforce Solutions', desc: 'Permanent, contract, C2H & RPO staffing', to: '/staffing-solutions', icon: Briefcase },
  { group: 'Pages', label: 'Training & Development', desc: 'Industry-ready CAD, VLSI, embedded & IT tracks', to: '/training-services', icon: GraduationCap },
  { group: 'Pages', label: 'All Industries', desc: 'Interactive searchable industry explorer', to: '/industries', icon: Factory },
  { group: 'Pages', label: 'Offshore Development Centre (ODC)', desc: 'Dedicated offshore engineering teams', to: '/engineering-services#odc', icon: Briefcase },
  { group: 'Pages', label: 'Heavy Machinery Engineering', desc: 'Mining, construction, booms, hydraulics & 3D model', to: '/heavy-machinery', icon: Factory },
  { group: 'Pages', label: 'Blogs', desc: 'Articles from the SAN team', to: '/blogs', icon: Briefcase },
  { group: 'Pages', label: 'Products', desc: 'SAN HRMS, CareerConnect AI, ATS and LMS', to: '/products', icon: Briefcase },
  { group: 'Pages', label: 'Projects', desc: 'Engineering work delivered for clients', to: '/projects', icon: Briefcase },
  { group: 'Pages', label: 'Careers — Job Seekers', desc: 'Open roles, search, filters & resume upload', to: '/careers', icon: Briefcase },
  { group: 'Pages', label: 'Careers — Employers', desc: 'Hire checked engineers and technical people', to: '/careers?track=client', icon: Briefcase },
  { group: 'Pages', label: 'Contact Us', desc: 'Coimbatore & Erode offices, phone, email & enquiry form', to: '/contact-us', icon: FileText },
]

/**
 * Global Command-Palette Search (Ctrl+K / Cmd+K or header search icon).
 */
/**
 * @param {{
 *   open: boolean,
 *   onClose: () => void,
 * }} props
 */
export function CommandSearch({ open, onClose }) {
  const { blog } = useSiteContent()
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)

  const index = useMemo(() => {
    const industryItems = allIndustries.map((ind) => ({
      group: 'Industries',
      label: ind.name,
      desc: ind.capabilities,
      to: ind.slug === 'heavy-engineering' ? '/heavy-machinery' : `/industries#${ind.slug}`,
      icon: Factory,
    }))
    const staffingItems = staffingModels.map((m) => ({
      group: 'Workforce',
      label: m.name,
      desc: m.subtitle,
      to: '/staffing-solutions',
      icon: Briefcase,
    }))
    return [...BASE_ITEMS.filter((i) => blog.enabled || i.to !== '/blogs'), ...industryItems, ...staffingItems]
  }, [blog.enabled])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return index.slice(0, 10)
    return index
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q),
      )
      .slice(0, 12)
  }, [index, query])

  useEffect(() => {
    if (!open) return
    const t = window.setTimeout(() => inputRef.current?.focus(), 40)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(t)
      document.body.style.overflow = prev
    }
  }, [open])

  function select(item) {
    if (!item) return
    navigate(item.to)
    setQuery('')
    onClose()
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((i) => Math.min(results.length - 1, i + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((i) => Math.max(0, i - 1))
    } else if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault()
      select(results[activeIdx])
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-start justify-center p-4 pt-[10vh] sm:p-6 sm:pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Search SAN Engineering Solutions"
        >
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy/70 backdrop-blur-xs"
          />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[8px] border border-rule bg-white shadow-[0_32px_80px_-20px_rgba(7,20,38,0.55)]"
          >
            <div className="flex items-center gap-3 border-b border-rule px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-blue" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIdx(0)
                }}
                onKeyDown={onKeyDown}
                placeholder="Search services, industries, staffing models, pages…"
                aria-label="Search website"
                className="w-full bg-transparent text-[15.5px] text-ink placeholder:text-steel focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-rule text-steel hover:bg-slate-bg hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-steel">
                  No results found for “{query}”. Try searching for CAD, Automotive, Staffing, or Training.
                </p>
              ) : (
                <ul role="listbox">
                  {results.map((item, idx) => {
                    const Icon = item.icon
                    const active = idx === activeIdx
                    return (
                      <li key={`${item.group}-${item.label}`}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={() => select(item)}
                          className={`flex w-full items-center gap-3 rounded-[5px] px-3 py-2.5 text-left transition ${
                            active ? 'bg-slate-bg text-navy' : 'text-ink hover:bg-slate-bg/60'
                          }`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] ${
                              active ? 'bg-blue text-white' : 'bg-pale text-blue'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[15px] font-bold">{item.label}</span>
                            <span className="block truncate text-xs text-steel">{item.desc}</span>
                          </span>
                          <span className="hidden shrink-0 rounded-[3px] border border-rule bg-white px-2 py-0.5 text-[12px] font-bold uppercase tracking-wider text-steel sm:inline">
                            {item.group}
                          </span>
                          <ArrowRight className={`h-4 w-4 shrink-0 ${active ? 'text-amber' : 'text-rule'}`} />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-rule bg-slate-bg px-4 py-2 text-[13px] font-medium text-steel">
              <span>Use ↑ ↓ arrows and Enter to jump</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
