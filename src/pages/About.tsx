import { useSiteContent } from '../lib/siteContent'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MotionList, MotionItem } from '../components/ui/MotionList'
import { RevealBlock } from '../components/ui/RevealBlock'
import { CTABand } from '../components/ui/CTABand'
import { ClientCards } from '../components/ui/ClientCards'
import { FounderStory } from '../components/ui/FounderStory'
import { WorkforceStory } from '../components/v2/WorkforceStory'
import { CinematicTimeline } from '../components/v2/CinematicTimeline'
import { about as a } from '../content/about'
import {
  sanGroupTimeline,
} from '../content/sanData'
import { primaryCta } from '../content/site'
import { growth } from '../content/growth'
import { Button } from '../components/Button'
import { LineChart } from '../components/LineChart'
import { usePageMeta } from '../components/usePageMeta'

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
        image="office-coimbatore-hall.webp"
      >
        <Button to="/about-us#group" variant="primary">Our Group Story</Button>
        <Button to={primaryCta.to} variant="glass">Contact us</Button>
      </PageHero>

      <section className="border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap flex flex-col items-center gap-8 text-center">
          <RevealBlock direction="left" className="w-full">
            <SectionHeading eyebrow="Company Overview" title="Who we are" />
            <dl className="mx-auto mt-6 grid max-w-4xl gap-6 border-t border-rule pt-6 text-sm sm:grid-cols-2">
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
          <RevealBlock direction="right" delay={0.08} className="mx-auto max-w-4xl space-y-5">
            {a.who.paragraphs.slice(1).map((p, i) => (
              <p key={i} className="mx-auto text-[16.5px] leading-relaxed text-steel">
                {p}
              </p>
            ))}
          </RevealBlock>
        </div>
      </section>

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <MotionList className="wrap grid gap-6 md:grid-cols-2">
          <MotionItem className="rounded-[6px] bg-pale p-8 lg:p-12">
            <h2 className="mt-2 !text-2xl sm:!text-3xl">{a.visionMission.vision.title}</h2>
            <p className="mt-4 leading-relaxed text-steel">{a.visionMission.vision.text}</p>
          </MotionItem>
          <MotionItem className="on-navy rounded-[6px] bg-navy p-8 text-white lg:p-12">
            <h2 className="mt-2 !text-2xl !text-white sm:!text-3xl">{a.visionMission.mission.title}</h2>
            <p className="mt-4 leading-relaxed text-white/80">{a.visionMission.mission.text}</p>
          </MotionItem>
        </MotionList>
      </section>

      <FounderStory leader={leader} />

      <section id="group" className="scroll-mt-24 border-b border-rule bg-white/68 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="SAN Group Journey"
            title="Our group growth story"
          />
          <MotionList className="mt-10 grid gap-6 md:grid-cols-3">
            {sanGroupTimeline.map((g) => (
              <MotionItem
                key={g.year}
                className="rounded-[6px] border border-rule bg-slate-bg p-5 transition-all hover:bg-white"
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

      <CinematicTimeline />

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <RevealBlock direction="right" delay={0.08} className="lg:col-span-8 lg:col-start-3">
            <SectionHeading eyebrow="Company Strength" title={a.growth.heading} />
            <div className="mt-8 rounded-[6px] border border-rule bg-white p-5 shadow-[0_12px_28px_-20px_rgba(7,25,51,0.22)]">
              <LineChart data={growth} caption={a.growth.caption} />
            </div>
          </RevealBlock>
        </div>
      </section>

      <WorkforceStory />

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap">
          <SectionHeading
            eyebrow="Deployment Record"
            title="Clients &amp; candidate deployments"
          />
          <ClientCards />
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
