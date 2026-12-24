import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Car, Factory, Laptop, Building2, Plane, Zap, Droplets, Cog } from 'lucide-react'

const DOMAINS = [
  { name: 'Automotive', icon: Car, roles: ['Mechanical Engineering', 'Design & Development', 'Quality Engineer / Analysts', 'Modelling & Detailing', 'HVAC'], angle: 0, color: '#007ac3' },
  { name: 'Industrial & Manufacturing', icon: Factory, roles: ['Production Engineer', 'Manufacturing Engineer', 'Quality Controller', 'PLM'], angle: 45, color: '#6366f1' },
  { name: 'IT / Networking', icon: Laptop, roles: ['Full Stack Developer', 'Testing (Manual & Automation)', 'Cloud Technologies', 'Networking Engineer'], angle: 90, color: '#0ea5e9' },
  { name: 'Civil & Construction', icon: Building2, roles: ['Structural Engineer', 'Interior & Exterior', 'Inspection Engineer', 'Infrastructure'], angle: 135, color: '#14b8a6' },
  { name: 'Aerospace', icon: Plane, roles: ['Engine Design', 'Structural Analysis', 'Stress Engineering', 'Cabin Design'], angle: 180, color: '#8b5cf6' },
  { name: 'Electrical & Embedded', icon: Zap, roles: ['Harness & Routing', 'Design Architect', 'Electrical Schematic', 'Electrical Drawing'], angle: 225, color: '#65a30d' },
  { name: 'Oil and Gas', icon: Droplets, roles: ['Piping Design', 'Plant Maintenance', 'SP3D Administration', 'Instrumentation'], angle: 270, color: '#ea580c' },
  { name: 'Heavy Engineering', icon: Cog, roles: ['Tool Design', 'Jigs & Fixtures', 'Industrial Machines', 'Design & Development'], angle: 315, color: '#d97706' },
]

/**
 * Interactive 8-Domain Radial Technology Orbit Hub
 * inspired directly by SAN brochure Page 6.
 */
export function TechOrbitHub() {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = DOMAINS[activeIdx]
  const ActiveIcon = active.icon

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      {/* Radial 3D orbiting diamond hub (desktop) */}
      <div className="relative mx-auto hidden h-[470px] w-[470px] items-center justify-center sm:flex lg:col-span-6">
        {/* Rotating subtle orbital rings */}
        <div
          aria-hidden="true"
          className="gear-spin pointer-events-none absolute inset-10 rounded-full border border-dashed border-blue/30"
        />
        <div
          aria-hidden="true"
          className="gear-spin-rev pointer-events-none absolute inset-24 rounded-full border border-sky-400/25"
        />

        {/* Center hub medallion */}
        <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full bg-gradient-to-br from-navy to-blue p-4 text-center text-white shadow-[0_0_55px_rgba(0,122,195,0.45)] ring-4 ring-white">
          <ActiveIcon className="h-7 w-7 text-sky-200" />
          <span className="mt-1.5 text-[13px] font-bold uppercase leading-tight tracking-wider">
            Technologies We Support
          </span>
        </div>

        {/* 8 Orbiting interactive diamond nodes */}
        {DOMAINS.map((d, i) => {
          const rad = ((d.angle - 90) * Math.PI) / 180
          const r = 186
          const x = Math.cos(rad) * r
          const y = Math.sin(rad) * r
          const Icon = d.icon
          const on = i === activeIdx
          return (
            <button
              key={d.name}
              type="button"
              onMouseEnter={() => setActiveIdx(i)}
              onClick={() => setActiveIdx(i)}
              style={{
                transform: `translate(${x}px, ${y}px) ${on ? 'scale(1.16)' : 'scale(1)'}`,
                backgroundColor: on ? d.color : '#ffffff',
              }}
              className={`absolute flex h-24 w-24 flex-col items-center justify-center rounded-3xl p-2 text-center shadow-[0_14px_34px_-10px_rgba(7,20,38,0.22)] transition-all duration-300 ${
                on ? 'z-20 text-white shadow-[0_0_32px_rgba(0,122,195,0.5)]' : 'text-navy hover:z-20 hover:shadow-xl'
              }`}
            >
              <Icon className="h-6 w-6 shrink-0" style={{ color: on ? '#fff' : d.color }} />
              <span className="mt-1 text-[12px] font-bold leading-tight">{d.name.split(' ')[0]}</span>
            </button>
          )
        })}
      </div>

      {/* Mobile selector pills */}
      <div className="flex flex-wrap gap-2 sm:hidden">
        {DOMAINS.map((d, i) => {
          const on = i === activeIdx
          return (
            <button
              key={d.name}
              type="button"
              onClick={() => setActiveIdx(i)}
              style={on ? { backgroundColor: d.color } : undefined}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                on ? 'text-white shadow-md' : 'bg-pale text-navy'
              }`}
            >
              {d.name}
            </button>
          )
        })}
      </div>

      {/* Active Domain Detail Panel */}
      <div className="lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
            className="bg-gradient-to-br from-white to-pale/55 p-8 shadow-[0_28px_70px_-18px_rgba(23,75,151,0.16)] sm:p-10"
            style={{ borderRadius: '48px 16px 48px 16px' }}
          >
            <div className="flex items-center gap-4">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
                style={{ backgroundColor: active.color }}
              >
                <ActiveIcon className="h-7 w-7" />
              </span>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue">
                  Domain 0{activeIdx + 1} / 08
                </p>
                <h3 className="text-2xl font-bold text-navy sm:text-3xl">{active.name}</h3>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {active.roles.map((role) => (
                <div
                  key={role}
                  className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-navy shadow-sm"
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: active.color }} />
                  {role}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
