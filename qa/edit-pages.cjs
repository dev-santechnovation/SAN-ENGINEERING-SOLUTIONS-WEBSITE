const fs = require('fs')
const rd = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n')
const wr = (f, s) => fs.writeFileSync(f, s)
function rep(f, a, b, all) {
  let s = rd(f)
  if (!s.includes(a)) { console.log('MISS', f, a.slice(0, 60)); return }
  s = all ? s.split(a).join(b) : s.replace(a, b)
  wr(f, s)
}
// number props on v2 sections
rep('src/components/v2/EngineeringStory.tsx', 'export function EngineeringStory() {', "export function EngineeringStory({ number = '04' }: { number?: string }) {")
rep('src/components/v2/EngineeringStory.tsx', '04 — Engineering capabilities', '{number} — Engineering capabilities', true)
rep('src/components/v2/ProcessFlow.tsx', 'export function ProcessFlow() {', "export function ProcessFlow({ number = '06' }: { number?: string }) {")
rep('src/components/v2/ProcessFlow.tsx', '06 — Process', '{number} — Process')
rep('src/components/v2/CinematicTimeline.tsx', 'export function CinematicTimeline() {', "export function CinematicTimeline({ number = '09' }: { number?: string }) {")
rep('src/components/v2/CinematicTimeline.tsx', '09 — Our journey · built steadily since 2017', '{number} — Our journey · built steadily since 2017')
rep('src/components/v2/CinematicTimeline.tsx', '09 — Our journey</p>', '{number} — Our journey</p>')

// About: cinematic timeline replaces the small interactive timeline
const A = 'src/pages/About.tsx'
let s = rd(A)
s = s.replace("import { CompanyTimeline } from '../components/ui/CompanyTimeline'", "import { CinematicTimeline } from '../components/v2/CinematicTimeline'")
s = s.replace(/      <section className="border-b border-rule bg-slate-bg\/72 py-12 lg:py-16">\n        <div className="wrap grid gap-12 lg:grid-cols-12">\n          <RevealBlock direction="left" className="lg:col-span-6">[\s\S]*?<\/RevealBlock>\n          <RevealBlock direction="right" delay=\{0.08\} className="lg:col-span-6">/, `      <CinematicTimeline number="03" />

      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <RevealBlock direction="right" delay={0.08} className="lg:col-span-8 lg:col-start-3">`)
s = s.replace(/import \{\n  sanGroupTimeline,\n  milestonesByYear,/, 'import {\n  sanGroupTimeline,')
wr(A, s)

// Engineering: pinned story + process flow
const E = 'src/pages/Engineering.tsx'
s = rd(E)
s = s.replace(/      <section className="border-b border-rule bg-slate-bg\/72 py-12 lg:py-16">\n        <div className="wrap">\n          <SectionHeading\n            eyebrow="01 \/ Capabilities"[\s\S]*?<\/MotionList>\n        <\/div>\n      <\/section>/, '      <EngineeringStory number="01" />')
s = s.replace(/      <section className="border-b border-rule bg-slate-bg\/72 py-12 lg:py-16">\n        <div className="wrap">\n          <SectionHeading eyebrow="04 \/ Development Timeline"[\s\S]*?<\/section>/, '      <ProcessFlow number="04" />')
s = s.replace("import { PageHero } from '../components/ui/PageHero'", "import { PageHero } from '../components/ui/PageHero'\nimport { EngineeringStory } from '../components/v2/EngineeringStory'\nimport { ProcessFlow } from '../components/v2/ProcessFlow'")
wr(E, s)

// Industries: explorer first
const I = 'src/pages/Industries.tsx'
s = rd(I)
s = s.replace("import { PageHero } from '../components/ui/PageHero'", "import { PageHero } from '../components/ui/PageHero'\nimport { IndustryExplorer } from '../components/v2/IndustryExplorer'")
s = s.replace('      </PageHero>\n\n      <section className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">', '      </PageHero>\n\n      <IndustryExplorer number="01" heading="Pick a sector. See what we do in it." />\n\n      <section id="directory" className="border-b border-rule bg-slate-bg/72 py-12 lg:py-16">')
wr(I, s)

// Staffing: horizontal recruitment story replaces the 4-stage process section
const S = 'src/pages/Staffing.tsx'
s = rd(S)
s = s.replace("import { PageHero } from '../components/ui/PageHero'", "import { PageHero } from '../components/ui/PageHero'\nimport { WorkforceStory } from '../components/v2/WorkforceStory'")
wr(S, s)

// hero variants
const V = { Engineering: "", ProductDevelopment: 'variant="wire"', DesignSupport: 'variant="wire" accent="#00d4ff"', DataConversion: 'variant="wire" accent="#00d4ff"', HeavyMachinery: 'variant="curtain"', Staffing: '', Training: 'variant="wire"', Industries: 'variant="center"', Careers: '', Contact: 'variant="center"', About: '' }
for (const [p, v] of Object.entries(V)) {
  if (!v) continue
  rep(`src/pages/${p}.tsx`, '<PageHero\n', `<PageHero\n        ${v}\n`)
}
