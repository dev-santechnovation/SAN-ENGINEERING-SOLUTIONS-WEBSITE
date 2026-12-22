import { useSiteContent } from '../lib/siteContent'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, ArrowUpRight, Copy, Check } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { RevealBlock } from '../components/ui/RevealBlock'
import { company } from '../content/site'
import { contactPage as c } from '../content/forms'
import { ProjectWizard } from '../components/v2/ProjectWizard'
import { usePageMeta } from '../components/usePageMeta'

const directions = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`SAN Engineering Solutions, ${address}`)}`

const mapEmbedUrl = (address: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(`SAN Engineering Solutions, ${address}`)}&t=&z=14&ie=UTF8&iwloc=&output=embed`

export default function Contact() {
  useSiteContent()
  usePageMeta('contact')
  const [copied, setCopied] = useState(false)
  const [activeCity, setActiveCity] = useState(0)
  const office = company.offices[activeCity]

  const copyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(company.email).catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <PageHero
        variant="center"
        crumb="Contact Us"
        eyebrow="Get in touch"
        title="Let's discuss your requirement"
        text="Reach our engineering, workforce, and training teams across Perundurai and Coimbatore."
        image="office-erode.webp"
      >
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[6px] border border-white/40 px-5 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-navy"
        >
          <span>{company.email}</span>
          {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
        </button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <MotionList className="space-y-6 lg:col-span-5">
            <MotionItem>
              <div className="rounded-[6px] border border-rule border-t-4 border-t-orange bg-white p-5">
                <p className="text-lg font-bold text-ink">Call or email us</p>
                <ul className="mt-3 space-y-1.5 text-sm text-steel">
                  {company.phones.map((ph) => (
                    <li key={ph}>
                      <a href={`tel:${ph.replace(/\s/g, '')}`} className="font-semibold text-blue hover:underline">{ph}</a>
                    </li>
                  ))}
                  <li>
                    <a href={`mailto:${company.email}`} className="font-semibold text-blue hover:underline">{company.email}</a>
                  </li>
                  <li>{company.hours}</li>
                </ul>
              </div>
            </MotionItem>
            {company.offices.map((o) => (
              <MotionItem key={o.city}>
                <address className="card-lift block rounded-[6px] border border-rule border-t-4 border-t-blue bg-slate-bg p-5 not-italic hover:border-t-teal hover:bg-white">
                  <p className="flex items-center gap-2 text-lg font-bold text-ink">
                    <MapPin className="h-4 w-4 text-blue" />
                    {o.city} Office
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{o.lines}</p>
                  <a
                    href={directions(o.lines)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-blue hover:text-blue"
                  >
                    {c.directions}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </address>
              </MotionItem>
            ))}

          </MotionList>

          <RevealBlock direction="right" delay={0.08} className="rounded-[6px] border border-rule bg-slate-bg p-6 sm:p-10 lg:col-span-7">
            <SectionHeading
              eyebrow="Enquiry Form"
              title="Start your project enquiry"
              text="Six short steps. Attach CAD or specification documents (up to 10 MB) if you have them."
            />
            <div className="mt-7">
              <ProjectWizard />
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="!text-2xl">{c.mapHeading}</h2>
            <div className="inline-flex rounded-[8px] border border-rule bg-white p-1 text-sm font-semibold">
              {company.offices.map((o, i) => {
                const active = activeCity === i
                return (
                  <button
                    key={o.city}
                    type="button"
                    onClick={() => setActiveCity(i)}
                    className={`relative rounded-[6px] px-5 py-2 transition-colors ${active ? 'text-white' : 'text-steel hover:text-ink'}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="contact-city-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        className="absolute inset-0 rounded-[6px] bg-blue"
                      />
                    )}
                    <span className="relative z-10">{o.city}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <RevealBlock className="relative overflow-hidden rounded-[6px] border border-rule bg-white shadow-[0_18px_40px_-28px_rgba(20,99,243,0.3)]">
            <iframe
              key={office.city}
              title={`Map of SAN Engineering Solutions ${office.city} Office`}
              src={mapEmbedUrl(office.lines)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px]"
            />
          </RevealBlock>
        </div>
      </section>
    </>
  )
}
