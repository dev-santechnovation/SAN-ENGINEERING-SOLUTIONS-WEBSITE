import { useSiteContent } from '../lib/siteContent'
import { MapPin, ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import { ClientLogo } from '../components/ui/ClientLogo'
import { CompanyTimeline } from '../components/ui/CompanyTimeline'
import { about as a } from '../content/about'
import {
  sanGroupTimeline,
  milestonesByYear,
  clientDeployments,
  allClientNames,
  recruitmentInfrastructure,
} from '../content/sanData'
import { company, primaryCta } from '../content/site'
import { growth } from '../content/growth'
import { Button } from '../components/Button'
import { LineChart } from '../components/LineChart'
import { usePageMeta } from '../components/usePageMeta'

const directions = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`SAN Engineering Solutions, ${address}`)}`

export default function About() {
  const { leadership: leader } = useSiteContent()
  usePageMeta('about')
  return (
    <>
      <PageHero
        crumb="About Us"
        eyebrow="About SAN"
        title={<>Engineering &amp; Technical Workforce Partner Since 2017</>}
        text={<>{a.who.paragraphs[0]}</>}
        image="office-coimbatore.webp"
      >
        <Button to="/about-us#group" variant="primary">Our Group Story</Button>
        <Button to={primaryCta.to} variant="glass">Contact us</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <RevealBlock direction="left" className="lg:col-span-4">
            <SectionHeading eyebrow="01 / Company Overview" title="Who we are" />
            <dl className="mt-8 space-y-4 border-t border-rule pt-6 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-blue">Facilities</dt>
                <dd className="mt-1 font-semibold text-ink">Perundurai · Coimbatore</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-blue">Explicit Domains</dt>
                <dd className="mt-1 text-steel">{a.explicitDomains.join(' · ')}</dd>
              </div>
            </dl>
          </RevealBlock>
          <RevealBlock direction="right" delay={0.08} className="space-y-5 lg:col-span-8">
            {a.who.paragraphs.slice(1).map((p, i) => (
              <p key={i} className="measure text-[16.5px] leading-relaxed text-steel">
                {p}
              </p>
            ))}
          </RevealBlock>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <MotionList className="wrap grid gap-6 md:grid-cols-2">
          <MotionItem className="rounded-[6px] border border-blue/25 bg-pale p-8 lg:p-12">
            <p className="eyebrow">Vision</p>
            <h2 className="mt-2 !text-2xl sm:!text-3xl">{a.visionMission.vision.title}</h2>
            <p className="mt-4 leading-relaxed text-steel">{a.visionMission.vision.text}</p>
          </MotionItem>
          <MotionItem className="on-navy rounded-[6px] bg-navy p-8 text-white lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan">Mission</p>
            <h2 className="mt-2 !text-2xl !text-white sm:!text-3xl">{a.visionMission.mission.title}</h2>
            <p className="mt-4 leading-relaxed text-white/80">{a.visionMission.mission.text}</p>
          </MotionItem>
        </MotionList>
      </section>

      <section id="group" className="scroll-mt-24 border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="02 / SAN Group Journey"
            title="Our group growth story"
          />
          <MotionList className="mt-10 grid gap-6 md:grid-cols-3">
            {sanGroupTimeline.map((g) => (
              <MotionItem
                key={g.year}
                className="rounded-[6px] border border-rule border-t-4 border-t-blue bg-slate-bg p-5 transition-all hover:border-t-teal hover:bg-white"
              >
                <p className="num font-mono text-sm font-bold text-blue">{g.year}</p>
                <h3 className="mt-2 text-lg font-bold text-ink">{g.name}</h3>
                <p className="mt-2 text-sm font-medium text-ink">{g.summary}</p>
                <p className="mt-2 text-xs leading-relaxed text-steel">{g.detail}</p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <RevealBlock direction="left" className="lg:col-span-6">
            <SectionHeading
              eyebrow="03 / Milestones"
              title="Building partnerships since 2017"
            />
            <div className="mt-8">
              <CompanyTimeline milestones={milestonesByYear} />
            </div>
          </RevealBlock>
          <RevealBlock direction="right" delay={0.08} className="lg:col-span-6">
            <SectionHeading eyebrow="Company Strength" title={a.growth.heading} />
            <div className="mt-8 rounded-[6px] border border-rule bg-white p-5 shadow-[0_12px_28px_-20px_rgba(7,25,51,0.22)]">
              <LineChart data={growth} caption={a.growth.caption} />
            </div>
            <p className="mt-3 text-xs text-steel">
              Company headcount progression 2017–2023 (257* per company brochure).
            </p>
          </RevealBlock>
        </div>
      </section>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="04 / Infrastructure"
            title="People, process, and recruitment infrastructure"
          />
          <MotionList className="mt-10 grid gap-6 md:grid-cols-2">
            {recruitmentInfrastructure.map((item, i) => (
              <MotionItem key={item.title} className="rounded-[6px] border border-rule bg-slate-bg p-6">
                <span className="font-mono text-xs font-semibold text-blue">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{item.detail}</p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="05 / Deployment Record"
            title="Clients &amp; candidate deployments"
          />
          <RevealBlock className="table-scroll mt-8 overflow-hidden card-lift rounded-[6px] border border-rule bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold">Client</th>
                  <th className="px-5 py-4 font-semibold">Supporting Since</th>
                  <th className="px-5 py-4 text-right font-semibold">TP Candidates</th>
                  <th className="px-5 py-4 text-right font-semibold">FT Candidates</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {clientDeployments.map((r) => (
                  <tr key={r.client} className="hover:bg-slate-bg/60">
                    <td className="px-5 py-2.5 font-semibold text-ink">
                      <ClientLogo name={r.client} variant="inline" />
                    </td>
                    <td className="num px-5 py-3 text-steel">{r.since}</td>
                    <td className="num px-5 py-3 text-right text-blue">{r.tp}</td>
                    <td className="num px-5 py-3 text-right font-bold text-ink">{r.ft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </RevealBlock>
          <div className="mt-10">
            <p className="eyebrow">All Client Organizations</p>
            <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {allClientNames.map((n) => (
                <ClientLogo key={n} name={n} variant="card" className="!w-full" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading eyebrow="Leadership" title={`${leader.name}, ${leader.title}`} />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <img
                src={leader.photo}
                alt={`${leader.name}, ${leader.title} of SAN Engineering Solutions`}
                width={600}
                height={800}
                loading="lazy"
                className="w-full max-w-sm rounded-[6px] border border-rule border-t-4 border-t-orange object-cover shadow-lg"
              />
              <p className="mt-3 text-lg font-bold text-ink">{leader.name}</p>
              <p className="text-sm text-steel">{leader.title}, SAN Engineering Solutions</p>
            </div>
            <div className="space-y-4 text-steel lg:col-span-8">
              {leader.bio.split(/\n\s*\n/).filter(Boolean).map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading eyebrow="06 / Office Locations" title="Our offices" />
          <MotionList className="mt-10 grid gap-8 md:grid-cols-2">
            {company.offices.map((o, i) => (
              <MotionItem key={o.city} className="card-lift overflow-hidden rounded-[6px] border border-rule bg-slate-bg">
                <div className="img-zoom overflow-hidden">
                  <img
                    src={`/images/${a.offices.images[i].src}`}
                    alt={a.offices.images[i].alt}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-end justify-between gap-4 p-6">
                  <div>
                    <h3 className="flex items-center gap-2 text-xl font-bold text-ink">
                      <MapPin className="h-4 w-4 text-blue" />
                      {o.city}
                    </h3>
                    <address className="mt-1.5 max-w-sm not-italic text-sm text-steel">{o.lines}</address>
                  </div>
                  <a
                    href={directions(o.lines)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-[6px] border border-navy/25 px-4 py-2 text-xs font-semibold text-navy transition hover:bg-navy hover:text-white"
                  >
                    Directions
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </section>

      <CTABand
        eyebrow="Work With SAN"
        title="Partner with an engineering &amp; workforce team you can rely on"
        primaryLabel="Discuss a requirement"
        primaryTo={primaryCta.to}
        secondaryLabel="Explore services"
        secondaryTo="/engineering-services"
      />
    </>
  )
}
