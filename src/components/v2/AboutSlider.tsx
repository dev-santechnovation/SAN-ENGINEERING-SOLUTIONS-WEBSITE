import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { about } from '../../content/about'
import { primaryCta } from '../../content/site'
import { Button } from '../Button'

const slides = [
  { image: 'office-coimbatore-hall.webp', label: 'About SAN', title: 'Engineering & Technical Workforce Partner Since 2017', text: about.who.paragraphs[0], to: '', link: '' },
  { image: 'svc-design.webp', label: 'Our work', title: 'Design and product development', text: 'New product design, product improvement and reverse engineering with CAD / CAM / CAE tools.', to: '/engineering-services#product-development', link: 'Product development' },
  { image: 'svc-manufacturing.webp', label: 'Our work', title: 'Manufacturing and data conversion', text: 'Tooling and CNC support, and old drawings turned into accurate 3D models.', to: '/engineering-services#data-conversion', link: 'Data conversion' },
  { image: 'svc-embedded.webp', label: 'Our work', title: 'Embedded systems', text: 'Firmware, hardware and IoT work for vehicles, machines and equipment.', to: '/engineering-services', link: 'Engineering services' },
  { image: 'workforce.webp', label: 'Our work', title: 'Technical workforce', text: 'Skilled engineers and technicians for your projects, on contract or permanent.', to: '/staffing-solutions', link: 'Workforce' },
  { image: 'training-workstations.webp', label: 'Our work', title: 'Training', text: 'Job-ready courses in IT, embedded systems and mechanical design.', to: '/training-services', link: 'Courses' },
]

const DELAY = 6000

/** About page intro: who we are first, then the work we do, one slide at a time. */
export function AboutSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (n: number) => setIndex((n + slides.length) % slides.length)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), DELAY)
    return () => clearTimeout(t)
  }, [index, paused])

  const arrow = 'grid h-11 w-11 place-items-center rounded-full border border-white/35 transition-colors hover:bg-white hover:text-navy'

  return (
    <section
      aria-roledescription="carousel"
      aria-label="About SAN and our work"
      className="on-navy relative isolate overflow-hidden bg-midnight text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <img
          key={s.image}
          src={`/images/${s.image}`}
          alt=""
          loading={i ? 'lazy' : 'eager'}
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,#050e1c_10%,rgba(5,14,28,.84)_50%,rgba(5,14,28,.45))]" />

      <div className="wrap flex min-h-[560px] flex-col justify-center pb-10 pt-32 lg:min-h-[620px]">
        {/* every slide shares one grid cell, so the height never jumps */}
        <div className="grid">
          {slides.map((s, i) => {
            const on = i === index
            const Heading = i ? 'h2' : 'h1'
            return (
              <div
                key={s.title}
                inert={!on}
                className={`col-start-1 row-start-1 max-w-3xl transition-all duration-700 ${on ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-8 opacity-0'}`}
              >
                <p className="mono-label mb-5 text-cyan">{s.label}</p>
                <Heading className="page-title !text-white">{s.title}</Heading>
                <p className="mt-6 max-w-2xl text-[17.5px] leading-relaxed text-white/80">{s.text}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  {s.to ? (
                    <Button to={s.to} variant="primary">{s.link}</Button>
                  ) : (
                    <Button to="/about-us#group" variant="primary">Our Group Story</Button>
                  )}
                  <Button to={primaryCta.to} variant="glass">Contact us</Button>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex items-center gap-4">
          <button type="button" className={arrow} onClick={() => go(index - 1)} aria-label="Previous slide">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-1">
            {slides.map((s, i) => (
              <button key={s.title} type="button" onClick={() => go(i)} aria-label={`Show slide: ${s.title}`} aria-current={i === index} className="grid h-11 place-items-center px-1">
                <span className={`block h-2 rounded-full transition-all ${i === index ? 'w-8 bg-white' : 'w-2 bg-white/45'}`} />
              </button>
            ))}
          </div>
          <button type="button" className={arrow} onClick={() => go(index + 1)} aria-label="Next slide">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
