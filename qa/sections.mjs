import { chromium } from 'playwright'
import fs from 'node:fs'
const route = process.env.ROUTE || '/'
const tag = process.env.TAG || 'home'
const W = +(process.env.W || 1440), H = +(process.env.H || 900)
const out = 'qa/shots/after'; fs.mkdirSync(out, { recursive: true })
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: W, height: H } })
const errs = []
p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200)))
p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message.slice(0, 200)))
await p.goto('http://localhost:5173' + route, { waitUntil: 'load' })
await p.waitForTimeout(2500)
const names = process.argv.slice(2)
const targets = await p.evaluate(() => [...document.querySelectorAll('main section')].map((s, i) => ({ i, label: s.getAttribute('aria-label') || s.id || 'sec' + i, top: s.getBoundingClientRect().top + scrollY, h: s.offsetHeight })))
console.log(targets.map((t) => `${t.i}:${t.label}@${Math.round(t.top)}+${t.h}`).join('\n'))
for (const [k, t] of targets.entries()) {
  if (names.length && !names.includes(String(t.i))) continue
  const next = targets[k + 1]?.top ?? t.top + t.h
  const span = next - t.top
  const steps = span > 1.6 * H ? [0.08, 0.45, 0.9] : [0]
  for (const f of steps) {
    const y = t.top + f * (span - H)
    await p.evaluate((v) => window.scrollTo(0, v), Math.max(0, y))
    await p.waitForTimeout(2000)
    await p.screenshot({ path: `${out}/${tag}-${String(t.i).padStart(2, '0')}-${t.label.replace(/\W+/g, '-').slice(0, 24)}-${Math.round(f * 100)}.png` })
  }
}
console.log('errors', [...new Set(errs)])
await b.close()
