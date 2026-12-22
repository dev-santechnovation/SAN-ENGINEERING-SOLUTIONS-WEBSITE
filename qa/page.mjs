import { chromium } from 'playwright'
import fs from 'node:fs'
const [routeArg, tag, W = 1440, H = 900] = process.argv.slice(2); const route = routeArg.replace(/^C:\/Program Files\/Git/, '')
const out = 'qa/shots/after'; fs.mkdirSync(out, { recursive: true })
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: +W, height: +H } })
const errs = []
p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200)))
p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message.slice(0, 200)))
await p.goto('http://localhost:5173/' + route.replace(/^\//,''), { waitUntil: 'load' })
await p.waitForTimeout(3200)
await p.screenshot({ path: `${out}/${tag}-top.png` })
const full = process.env.FULL
if (full) {
  const Hh = await p.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < Hh; y += 500) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(250) }
  await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600)
  await p.screenshot({ path: `${out}/${tag}-full.png`, fullPage: true })
}
console.log(tag, 'errors', [...new Set(errs)], 'overflow', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth))
await b.close()
