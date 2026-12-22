const fs = require('fs')
const rd = (f) => fs.readFileSync(f, 'utf8')
const wr = (f, s) => fs.writeFileSync(f, s)
let f, s
// 1 EngineeringStory
f = 'src/components/v2/EngineeringStory.tsx'; s = rd(f)
let a = s.indexOf('    const show = (i: number) => {'), b = s.indexOf('    // initial state')
const neu = `    const show = (i: number) => {
      const dir = i > now ? 1 : -1
      const prev = now
      now = i
      setCur(i)
      // Robust against scroll jumps: every non-active, non-previous layer is reset instantly; only the previous one animates out.
      const park = (els: HTMLElement[], vars: gsap.TweenVars, out: gsap.TweenVars) =>
        els.forEach((el, k) => {
          if (k === i) return
          gsap.killTweensOf(el)
          if (k === prev) gsap.to(el, out)
          else gsap.set(el, vars)
        })
      park(titles, { y: 190 * dir }, { y: -190 * dir, duration: 0.55, ease: 'power3.inOut' })
      park(nums, { yPercent: 110 * dir }, { yPercent: -110 * dir, duration: 0.55, ease: 'power3.inOut' })
      park(lists, { opacity: 0, pointerEvents: 'none' }, { opacity: 0, y: -16, duration: 0.3, pointerEvents: 'none' })
      park(tags, { opacity: 0 }, { opacity: 0, duration: 0.25 })
      imgs.forEach((el, k) => {
        if (k === i) return
        gsap.killTweensOf(el)
        if (k !== prev) gsap.set(el, { clipPath: 'inset(100% 0 0 0)', zIndex: 1 })
        else el.style.zIndex = '1'
      })
      const d = prev >= 0 ? 0.12 : 0
      gsap.killTweensOf([titles[i], nums[i], lists[i], tags[i], imgs[i]])
      gsap.fromTo(titles[i], { y: 190 * dir, opacity: 1 }, { y: 0, duration: 0.8, ease: 'expo.out', delay: d })
      gsap.fromTo(nums[i], { yPercent: 110 * dir }, { yPercent: 0, duration: 0.8, ease: 'expo.out', delay: d })
      imgs[i].style.zIndex = '2'
      gsap.fromTo(imgs[i], { clipPath: dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.0, ease: 'expo.inOut' })
      gsap.fromTo(imgs[i].querySelector('img'), { scale: 1.3 }, { scale: 1, duration: 1.4, ease: 'expo.out' })
      gsap.fromTo(lists[i], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.3, pointerEvents: 'auto' })
      gsap.fromTo(tags[i], { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.6, delay: 0.5 })
      gsap.to(glow, { backgroundColor: VISUALS[i].accent, duration: 0.9 })
      navs.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'))
    }

`
s = s.slice(0, a) + neu + s.slice(b)
s = s.replace('gsap.set(titles, { opacity: 1, yPercent: 110 })', 'gsap.set(titles, { opacity: 1, y: 190 })')
s = s.replace('className="mono-label bg-midnight/80 px-2 py-1 text-[10px]" style={{ color: VISUALS[i].accent, position', 'className="mono-label whitespace-nowrap bg-midnight/80 px-2 py-1 text-[10px]" style={{ color: VISUALS[i].accent, position')
s = s.replace('{services.map((s, i) => (\n              <h3', '{services.map((s) => (\n              <h3')
s = s.replace('<SplitReveal as="span" className="sr-only">Scroll to move through our engineering capabilities, or select one below.</SplitReveal>', '<p className="sr-only">Scroll to move through our engineering capabilities, or select one below.</p>')
s = s.replace("import { SplitReveal } from '../../motion/components/SplitReveal'\n", '')
s = s.replace('export function EngineeringStory() {', "export function EngineeringStory({ number = '04' }: { number?: string }) {")
s = s.split('04 — Engineering capabilities').join('{number} — Engineering capabilities')
wr(f, s)
// 2 model
f = 'src/components/v2/EngineeringModel.tsx'; s = rd(f)
s = s.replace(/<span className=\{`mono-label hidden whitespace-nowrap border-l pl-2 text-\[10px\] sm:block[^`]*`\}>\{p\.name\}<\/span>/, "<span className={`mono-label whitespace-nowrap border-l bg-midnight/85 px-2 py-0.5 text-[10px] transition-opacity ${active === p.id ? 'border-amber text-amber opacity-100' : 'border-cyan/50 text-cyan/90 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}>{p.name}</span>")
s = s.replace('<i className="h-1.5 w-1.5 rounded-full bg-white" />', '<i className="text-[8px] font-bold not-italic leading-none text-white">{PARTS.indexOf(p) + 1}</i>')
s = s.replace('grid h-4 w-4 place-items-center', 'grid h-5 w-5 place-items-center')
wr(f, s)
// 3 intro
f = 'src/components/v2/IntroStory.tsx'; s = rd(f)
s = s.replace('className="display-lg mt-6"', 'className="display-md mt-6 !text-[clamp(2rem,4.2vw,4.1rem)]"'); wr(f, s)
// 4 workforce overlay
f = 'src/components/v2/WorkforceStory.tsx'; s = rd(f)
a = s.indexOf('        <div className="mx-auto max-w-[1320px] px-5 pt-20'); b = s.indexOf('        <HorizontalShowcase')
const head = s.slice(a, b); s = s.slice(0, a) + s.slice(b)
s = s.replace('<HorizontalShowcase label="Recruitment phases and delivery case study" className="pt-10 lg:pt-0">', '<HorizontalShowcase label="Recruitment phases and delivery case study" className="pt-10 lg:pt-0" overlay={\n' + head.replace('lg:absolute lg:inset-x-0 lg:top-24 lg:z-10 lg:pt-0', 'lg:absolute lg:left-0 lg:top-24 lg:z-10 lg:pt-0 lg:pl-[8vw]').replace('max-w-[1320px] px-5', 'px-5') + '}>')
wr(f, s)
// 5 explorer
f = 'src/components/v2/IndustryExplorer.tsx'; s = rd(f)
s = s.replace('lg:text-[1.65rem] lg:leading-tight', 'lg:text-[1.3rem] lg:leading-tight').replace('lg:py-[11px]', 'lg:py-[9px]'); wr(f, s)
// 6 number props
f = 'src/components/v2/ProcessFlow.tsx'; s = rd(f)
s = s.replace('export function ProcessFlow() {', "export function ProcessFlow({ number = '06' }: { number?: string }) {").replace('06 — Process', '{number} — Process'); wr(f, s)
f = 'src/components/v2/CinematicTimeline.tsx'; s = rd(f)
s = s.replace('export function CinematicTimeline() {', "export function CinematicTimeline({ number = '09' }: { number?: string }) {").replace('09 — Our journey · built steadily since 2017', '{number} — Our journey · built steadily since 2017').replace('09 — Our journey</p>', '{number} — Our journey</p>'); wr(f, s)
