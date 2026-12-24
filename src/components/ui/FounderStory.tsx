import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, Rocket, Building2, UsersRound } from 'lucide-react'
import { AnimatedCounter } from './AnimatedCounter'
import type { Leadership } from '../../lib/siteContent'

// Career history as listed on the founder's profile, oldest first. `logo` is a file in public/; without one, initials are shown.
const CAREER: readonly { company: string; logo?: string; mark: string; place?: string; now?: boolean; roles: readonly { title: string; period: string }[] }[] = [
  { company: 'Bharat Electronics Limited', logo: '/logos/career-bel.jpg', mark: 'BEL', place: 'Chennai Area', roles: [{ title: 'Engineer Trainee', period: 'Jan 2002 – Jan 2003' }, { title: 'Contract Engineer', period: 'Jan 2003 – May 2005' }] },
  { company: 'Twin City Fan Companies, Ltd', logo: '/logos/career-tcf.jpg', mark: 'TCF', place: 'Chennai Area', roles: [{ title: 'Senior Engineer', period: 'Jun 2005 – Dec 2007' }] },
  { company: 'SIVA Wind Turbine India Private Limited', logo: '/logos/siva-wind.png', mark: 'SIVA', place: 'Bengaluru, Karnataka', roles: [{ title: 'Lead Engineer', period: 'Jan 2008 – Oct 2010' }] },
  { company: 'Automotive Robotics India Pvt Limited', logo: '/logos/career-ari.jpg', mark: 'ARI', place: 'Greater Chennai Area', roles: [{ title: 'Assistant Manager', period: 'Nov 2010 – Aug 2015' }] },
  { company: 'Onward Technologies Limited', logo: '/logos/onward-technologies.png', mark: 'OT', place: 'Greater Chennai Area', roles: [{ title: 'Project Manager, Strategic Accounts', period: 'Aug 2015 – Nov 2017' }] },
  { company: 'SAN Engineering Solutions', logo: '/san-logo-color.webp', mark: 'SAN', now: true, roles: [{ title: 'Founder & Director', period: 'Dec 2017 – Present' }] },
  { company: 'SAN Planners and Building Designs', logo: '/logos/career-san-planners.jpg', mark: 'SP', now: true, roles: [{ title: 'Director', period: 'Jan 2024 – Present' }] },
  { company: 'SAN Technovation Pvt Ltd', logo: '/logos/san-technovation.png', mark: 'ST', now: true, roles: [{ title: 'Director', period: 'Jan 2025 – Present' }] },
]

const STATS = [
  { icon: Briefcase, value: 25, suffix: '+', label: 'Years of industry experience' },
  { icon: Building2, value: 5, suffix: '+', label: 'Major organizations' },
  { icon: UsersRound, value: 1000, suffix: '+', label: 'Professionals trained & staffed' },
  { icon: Rocket, value: 2017, suffix: '', label: 'Founded SAN Engineering Solutions' },
]

const fade = { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.5 } }

/** Founder profile, kept quiet: portrait and words, the career timeline and numbers. */
export function FounderStory({ leader }: { leader: Leadership }) {
  return (
    <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16" aria-label="Founder profile">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <motion.div {...fade} className="lg:col-span-4">
            <div className="mx-auto max-w-[340px] lg:sticky lg:top-28">
              <img src={leader.photo} alt={`${leader.name}, ${leader.title} of SAN Engineering Solutions`} width={720} height={960} loading="lazy" className="aspect-[4/5] w-full rounded-[18px] object-cover object-top shadow-[0_24px_50px_-30px_rgba(7,25,51,.5)]" />
              <p className="mt-5 font-display text-2xl font-extrabold text-ink">{leader.name}</p>
              <p className="font-semibold text-blue">{leader.title}, SAN Engineering Solutions</p>
              <blockquote className="mt-4  leading-relaxed text-steel">
                Leading people, projects and technology to give engineering and staffing services for a better future.
              </blockquote>
            </div>
          </motion.div>

          <div className="lg:col-span-8">
            <motion.div {...fade}>
              <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">The Journey of {leader.name}</h2>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-steel">From Mechanical Engineer to Business Leader, with 25+ years of experience in top global companies. SAN Engineering Solutions offers engineering, technology, training and staffing services that help industries build, run and grow well.</p>
            </motion.div>

            <p className="mt-8 flex items-center gap-3 rounded-[16px] border border-rule bg-white p-4 font-semibold text-ink"><GraduationCap className="h-6 w-6 shrink-0 text-blue" aria-hidden="true" />Education: Mechanical Engineering</p>
            <ol aria-label="Career journey" className="relative mt-4 space-y-4 before:absolute before:bottom-10 before:left-[43px] before:top-10 before:w-0.5 before:bg-gradient-to-b before:from-blue/15 before:to-blue sm:before:left-[59px]">
              {CAREER.map((c, i) => (
                <motion.li key={c.company} initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: Math.min(i, 3) * 0.08 }} className="group relative flex items-center gap-4 rounded-[16px] border border-rule bg-white p-3 shadow-[0_14px_30px_-24px_rgba(7,25,51,.45)] transition-colors hover:border-blue sm:gap-5 sm:p-4">
                  <span className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-[14px] border-2 bg-white p-1.5 transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24 sm:p-2 ${c.now ? 'border-blue' : 'border-rule'}`}>
                    {c.logo ? <img src={c.logo} alt="" loading="lazy" className="max-h-full w-full object-contain mix-blend-multiply" /> : <span aria-hidden="true" className="font-display text-base font-extrabold text-blue sm:text-xl">{c.mark}</span>}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-base font-extrabold leading-snug text-ink sm:text-lg">{c.company}</p>
                    {c.roles.map((r) => (
                      <p key={r.title} className="mt-1 text-[15px] leading-snug text-ink">
                        <span className="font-semibold">{r.title}</span>
                        <span className="block text-sm text-steel">{r.period}</span>
                      </p>
                    ))}
                    {c.place && <p className="mt-0.5 text-sm text-steel">{c.place}</p>}
                    {c.now && <span className="mt-2 inline-block rounded-full bg-blue px-2.5 py-0.5 text-xs font-bold text-white">Present</span>}
                  </div>
                </motion.li>
              ))}
            </ol>

            <motion.dl {...fade} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col rounded-[14px] border border-rule bg-white px-3 py-4 text-center">
                  <dt className="order-2 mt-1 text-sm leading-snug text-steel">{s.label}</dt>
                  <dd className="font-display text-3xl font-extrabold text-blue"><AnimatedCounter value={s.value} suffix={s.suffix} grouping={false} /></dd>
                </div>
              ))}
            </motion.dl>

          </div>
        </div>
      </div>
    </section>
  )
}
