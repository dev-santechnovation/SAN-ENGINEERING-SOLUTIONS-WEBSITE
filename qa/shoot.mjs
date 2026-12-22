import { chromium } from 'playwright'
import fs from 'node:fs'
const label = process.argv[2] || 'before'
const only = process.argv[3]
const routes = ['/', '/about-us', '/engineering-services', '/product-development', '/design-support', '/data-conversion', '/staffing-solutions', '/training-services', '/industries', '/heavy-machinery', '/careers', '/contact-us']
const sizes = [[390, 844, 'm'], [768, 1024, 't'], [1440, 900, 'd']]
const b = await chromium.launch({ channel: 'chrome' })
for (const [w, h, tag] of sizes) {
  if (only && only !== tag) continue
  const ctx = await b.newContext({ viewport: { width: w, height: h } })
  const p = await ctx.newPage()
  const errs = []
  p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 140)))
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message.slice(0, 140)))
  for (const r of routes) {
    await p.goto('http://localhost:5173' + r, { waitUntil: 'networkidle' }).catch(() => {})
    await p.waitForTimeout(1800)
    // scroll through to trigger reveals
    const H = await p.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < H; y += 600) { await p.evaluate(v => window.scrollTo(0, v), y); await p.waitForTimeout(90) }
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500)
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    const dir = `qa/shots/${label}`; fs.mkdirSync(dir, { recursive: true })
    await p.screenshot({ path: `${dir}/${tag}${r === '/' ? '-home' : r.replace(/\//g, '-')}.png`, fullPage: true })
    console.log(tag, r, 'H=' + H, ov > 1 ? 'OVERFLOW ' + ov : '')
  }
  if (errs.length) console.log('ERRORS', [...new Set(errs)].slice(0, 8))
  await ctx.close()
}
await b.close()
