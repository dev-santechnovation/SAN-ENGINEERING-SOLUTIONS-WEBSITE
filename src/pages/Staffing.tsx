import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { ProcessTimeline } from '../components/ui/ProcessTimeline'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import {
  staffingModels,
  technicalDomains,
  recruitmentInfrastructure,
  recruitmentPhases,
  slaAndTerms,
  deliveryCapabilities,
  deliveryNote,
  itSkills,
} from '../content/sanData'
import { Button } from '../components/Button'
import { usePageMeta } from '../components/usePageMeta'
import { IndiaMap } from '../components/IndiaMap'

export default function Staffing() {
  usePageMeta('staffing')
  const reduce = useReducedMotion()
  const [domainId, setDomainId] = useState<string>(technicalDomains[0].id)
  const activeDomain = technicalDomains.find((d) => d.id === domainId) ?? technicalDomains[0]

  return (
    <>
      <PageHero
        crumb="Workforce Solutions"
        eyebrow="Workforce Solutions"
        title={<>Workforce Solutions Aligned With Your Requirements</>}
        text={<>Permanent, contract, contract-to-hire, offshore development teams, and RPO — supported by 150+ recruiters across India and a 3.2 lakh+ candidate database.</>}
        image="staffing-shop-floor.webp"
      >
        <Button variant="primary" to="/contact-us?type=staffing">Request talent</Button>
        <Button to="/careers" variant="glass">For job seekers</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="01 / Engagement Models"
            title="Five structured engagement models"
            text="Flexible workforce structures built for long-term hiring, peak engineering demand, offshore centres, and high-volume RPO."
          />
          <MotionList className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {staffingModels.map((m, i) => (
              <MotionItem
                key={m.id}
                className={`flex flex-col rounded-[6px] border border-rule bg-slate-bg p-6 transition-colors hover:border-blue/50 hover:bg-white ${
                  i === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <span className="font-mono text-xs font-semibold text-blue">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-bold text-ink">{m.name}</h3>
                <p className="mt-1 text-xs font-semibold text-blue">{m.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">{m.description}</p>
                <p className="mt-5 border-t border-rule pt-3 text-xs font-medium text-steel">
                  Best for: <span className="text-ink">{m.bestFor}</span>
                </p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="02 / Technical Recruitment"
            title="Specialized hiring across five core domains"
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {technicalDomains.map((d) => {
              const on = d.id === domainId
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDomainId(d.id)}
                  className={`relative rounded-[6px] border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    on ? 'border-blue text-white' : 'border-rule bg-white text-ink hover:border-blue'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="staff-domain-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-[5px] bg-blue"
                    />
                  )}
                  <span className="relative z-10">{d.name}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 rounded-[6px] border border-rule bg-white p-6 shadow-[0_12px_28px_-20px_rgba(7,25,51,0.22)] lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <h3 className="text-2xl font-bold text-ink">{activeDomain.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel">{activeDomain.intro}</p>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-blue">Key Areas</p>
                  <p className="mt-1 text-sm font-medium text-navy">{activeDomain.sectors.join(' · ')}</p>
                </div>
                <div className="lg:col-span-7">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-steel">
                    Recruitment Specializations &amp; Skill Sets
                  </p>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {activeDomain.skills.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 rounded-[8px] border border-rule bg-slate-bg/70 px-4 py-3 text-sm font-medium text-ink">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="on-navy relative isolate overflow-hidden bg-navy py-20 text-white lg:py-24">
        <div aria-hidden="true" className="blueprint-overlay absolute inset-0 -z-10 opacity-30" />
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <RevealBlock direction="left" className="lg:col-span-7">
            <SectionHeading
              dark
              eyebrow="03 / Talent Network &amp; India Presence"
              title="Backed by people, process, and technology"
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {recruitmentInfrastructure.map((r) => (
                <div key={r.title} className="border-t border-white/20 pt-4">
                  <h3 className="text-base font-bold !text-white">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{r.detail}</p>
                </div>
              ))}
            </div>
          </RevealBlock>
          <RevealBlock direction="right" delay={0.08} className="lg:col-span-5">
            <div className="rounded-[6px] border border-white/15 bg-white/[0.04] p-6">
              <p className="text-center text-xs font-semibold uppercase tracking-wider text-cyan">
                Pan-India Deployment Reach · 185+ Onsite
              </p>
              <IndiaMap className="mt-4" />
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="border-b border-rule bg-white/68 py-10">
        <div className="wrap">
          <SectionHeading eyebrow="Delivery capabilities" title="Built to fill roles fast" text={deliveryNote} />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {deliveryCapabilities.map((d) => (
              <div key={d.label} className="rounded-[6px] border border-rule border-t-4 border-t-orange bg-white p-6 text-center">
                <p className="font-display text-3xl font-bold text-blue">{d.value}</p>
                <p className="mt-1 text-sm text-steel">{d.label}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-10 text-lg font-bold text-ink">Skills we hire for</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {itSkills.map((k) => (
              <li key={k} className="rounded-full border border-rule bg-white px-3 py-1 text-sm text-steel">{k}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="04 / Recruitment Process"
            title="Four stages from JD intake to onboarding"
            text="Select any stage below to inspect deliverables, screening gates, and onboarding controls."
          />
          <div className="mt-10">
            <ProcessTimeline interactive columns={4} steps={recruitmentPhases} />
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="05 / Commercial Terms"
            title="Turnaround time, replacement, and terms"
          />

          <RevealBlock className="table-scroll mt-8 overflow-hidden card-lift rounded-[6px] border border-rule bg-white">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold">Skill Set Level</th>
                  <th className="px-5 py-4 font-semibold">Target TAT</th>
                  <th className="px-5 py-4 font-semibold">Typical Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {slaAndTerms.tat.map((row) => (
                  <tr key={row.level} className="hover:bg-slate-bg/60">
                    <td className="px-5 py-3.5 font-semibold text-ink">{row.level}</td>
                    <td className="num px-5 py-3.5 font-bold text-blue">{row.time}</td>
                    <td className="px-5 py-3.5 text-steel">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </RevealBlock>

          <MotionList className="mt-8 grid gap-6 md:grid-cols-2">
            <MotionItem className="rounded-[6px] border border-rule border-t-4 border-t-teal bg-white p-7">
              <h3 className="text-lg font-bold text-ink">90-Day Replacement Guarantee</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-steel">
                {slaAndTerms.replacement.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </MotionItem>
            <MotionItem className="rounded-[6px] border border-rule border-t-4 border-t-blue bg-white p-7">
              <h3 className="text-lg font-bold text-ink">Commercial &amp; Payment Terms</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-steel">
                {slaAndTerms.payment.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </MotionItem>
          </MotionList>
        </div>
      </section>

      <CTABand
        eyebrow="Hiring Requirement"
        title="Share your hiring requirement"
        text="Permanent, contract, C2H, ODC, or RPO — we respond promptly with vetted profiles."
        primaryLabel="Submit requirement"
        primaryTo="/contact-us?type=staffing"
        secondaryLabel="For job seekers"
        secondaryTo="/careers"
      />
    </>
  )
}
