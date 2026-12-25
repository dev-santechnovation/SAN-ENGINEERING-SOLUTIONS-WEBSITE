import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { about } from '../../content/about'
import { primaryCta } from '../../content/site'
import { Button } from '../Button'

const slides = [
  { image: 'office-coimbatore-hall.webp', label: 'About SAN', title: 'Engineering & Technical Workforce Partner Since 2017', text: about.who.paragraphs[0], to: '', link: '' },
  { image: 'svc-design.webp', label: 'Our work', title: 'Design and product development', text: 'New product design, product improvement and reverse engineering with CAD / CAM / CAE tools.', to: '/engineering-services#product-development', link: 'Product development' },
  { image: 'svc-manufacturing.webp', label: 'Our work', title: 'Manufacturing engineering', text: 'Tool design, CNC programming, prototyping and factory layout support.', to: '/engineering-services', link: 'Engineering services' },
  { image: 'svc-embedded.webp', label: 'Our work', title: 'Embedded systems', text: 'Firmware, hardware and IoT work for vehicles, machines and equipment.', to: '/engineering-services', link: 'Engineering services' },
  { image: 'workforce.webp', label: 'Our work', title: 'Technical workforce', text: 'Skilled engineers and technicians for your projects, on contract or permanent.', to: '/staffing-solutions', link: 'Workforce' },
]

const DELAY = 5000

/** About page intro: who we are, then the work we do. Slides move by themselves, with the words on the left and right in turn. */
export function AboutSlider() {
  const [[index, dir], setSlide] = useState<[number, number]>([0, 1])
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const show = (n: number, d: number) => setSlide([(n + slides.length) % slides.length, d])

  // fetch and decode the pictures early, so a slide never arrives blank
  useEffect(() => {
    slides.forEach((item) => {
      const img = new Image()
      img.src = `/images/${item.image}`
      img.decode().catch(() => {})
    })
  }, [])

  // runs on its own until the pause button is pressed
  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setSlide(([i]) => [(i + 1) % slides.length, 1]), DELAY)
    return () => clearTimeout(t)
  }, [index, paused])

  const s = slides[index]
  const right = index % 2 === 1
  const Heading = index ? 'h2' : 'h1'
  const arrow = 'grid h-11 w-11 place-items-center rounded-full border border-white/35 transition-colors hover:bg-white hover:text-navy'
  // with reduced motion the slides fade instead of travelling across
  const variants = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { x: `${d * 100}%` }),
    center: reduce ? { opacity: 1 } : { x: '0%' },
    exit: (d: number) => (reduce ? { opacity: 0 } : { x: `${d * -100}%` }),
  }

  return (
    <section aria-roledescription="carousel" aria-label="About SAN and our work" className="on-navy relative isolate min-h-[780px] overflow-hidden bg-midnight text-white sm:min-h-[680px]">
      <AnimatePresence initial={false} custom={dir}>
        <motion.div key={index} custom={dir} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} className="absolute inset-0">
          <img src={`/images/${s.image}`} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className={`absolute inset-0 ${right ? 'bg-[linear-gradient(265deg,#050e1c_10%,rgba(5,14,28,.84)_50%,rgba(5,14,28,.45))]' : 'bg-[linear-gradient(95deg,#050e1c_10%,rgba(5,14,28,.84)_50%,rgba(5,14,28,.45))]'}`} />
          <div className={`wrap relative flex h-full items-center pb-24 pt-32 ${right ? 'justify-end' : ''}`}>
            <div className="max-w-3xl">
              <p className="mono-label mb-5 text-cyan">{s.label}</p>
              <Heading className="page-title !text-white">{s.title}</Heading>
              <p className="mt-6 max-w-2xl text-[17.5px] leading-relaxed text-white/80">{s.text}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to={s.to || '/about-us#group'} variant="primary">{s.link || 'Our Group Story'}</Button>
                <Button to={primaryCta.to} variant="glass">Contact us</Button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-2 sm:gap-4">
        <button type="button" className={arrow} onClick={() => show(index - 1, -1)} aria-label="Previous slide">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-1">
          {slides.map((item, i) => (
            <button key={item.title} type="button" onClick={() => i !== index && show(i, i > index ? 1 : -1)} aria-label={`Show slide: ${item.title}`} aria-current={i === index} className="grid h-11 place-items-center px-1">
              <span className={`block h-2 rounded-full transition-all ${i === index ? 'w-8 bg-white' : 'w-2 bg-white/45'}`} />
            </button>
          ))}
        </div>
        <button type="button" className={arrow} onClick={() => show(index + 1, 1)} aria-label="Next slide">
          <ArrowRight className="h-5 w-5" />
        </button>
        <button type="button" className={arrow} onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play slides' : 'Pause slides'}>
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
      </div>
    </section>
  )
}
