const fs = require('fs')
const rd = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n')
function rep(f, a, b) { const s = rd(f); if (!s.includes(a)) { console.log('MISS', f, a.slice(0, 70)); return } fs.writeFileSync(f, s.replace(a, b)) }
const E = 'src/components/v2/EngineeringStory.tsx'
rep(E, '<div className="relative h-[8.5rem] overflow-hidden">', '<div className="grid overflow-hidden">')
rep(E, 'className="absolute inset-0 font-display text-[8rem] font-extrabold leading-none tracking-tighter"', 'className="[grid-area:1/1] font-display text-[clamp(4rem,15vh,8rem)] font-extrabold leading-[0.95] tracking-tighter"')
rep(E, '<div className="relative mt-4 h-[9.5rem] overflow-hidden">', '<div className="mt-3 grid overflow-hidden py-1">')
rep(E, 'className="absolute inset-x-0 top-0 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight !text-white"', 'className="[grid-area:1/1] font-display text-[clamp(1.6rem,5.2vh,2.6rem)] font-extrabold leading-[1.08] tracking-tight !text-white"')
rep(E, '<div className="relative mt-3 h-[12rem]">', '<div className="mt-4 grid">')
rep(E, '<div key={s.title} data-l className="absolute inset-0">', '<div key={s.title} data-l className="[grid-area:1/1]">')
rep(E, '<ul className="space-y-2 text-[15.5px] text-white/80">', '<ul className="space-y-[clamp(2px,0.9vh,8px)] text-[clamp(14px,2vh,15.5px)] text-white/80">')
rep(E, 'gap-8 px-8 pb-20 pt-28', 'gap-8 px-8 pb-[4.5rem] pt-24')
rep(E, 'className="cta cta--primary mt-6 self-start"', 'className="cta cta--primary mt-5 self-start"')
const W = 'src/components/v2/WorkforceStory.tsx'
rep(W, 'lg:pt-44', 'lg:pt-56')
rep(W, 'lg:pt-44', 'lg:pt-56')
rep(W, 'display-md mt-3 max-w-[22ch] !text-white', 'display-md mt-3 !text-[clamp(1.5rem,2.6vw,2.6rem)] !text-white lg:whitespace-nowrap')
const T = 'src/components/v2/CinematicTimeline.tsx'
rep(T, 'lg:text-[13rem]', 'lg:text-[clamp(6rem,24vh,13rem)]')
