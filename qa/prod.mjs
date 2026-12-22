import { chromium } from 'playwright'
const b = await chromium.launch({ channel: 'chrome' })
const routes = ['/', '/about-us', '/engineering-services', '/product-development', '/design-support', '/data-conversion', '/staffing-solutions', '/training-services', '/industries', '/heavy-machinery', '/careers', '/contact-us', '/nope-404']
for (const r of routes) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
  const errs = []
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && /hydrat|did not match|Minified React|#4\d\d/i.test(m.text()) && errs.push(m.text().slice(0, 120)))
  p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message.slice(0, 120)))
  await p.goto('http://localhost:3002' + r, { waitUntil: 'load' }); await p.waitForTimeout(2500)
  const m = await p.evaluate(() => ({ h1: document.querySelector('h1')?.textContent?.slice(0, 40), ovf: document.documentElement.scrollWidth - innerWidth }))
  // vitals
  const v = await p.evaluate(() => new Promise((res) => { let lcp = 0, cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true }); new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) cls += e.value }).observe({ type: 'layout-shift', buffered: true }); setTimeout(() => res({ lcp: Math.round(lcp), cls: +cls.toFixed(3) }), 500) }))
  console.log(r.padEnd(24), JSON.stringify(m), JSON.stringify(v), errs.length ? 'ERR ' + errs : 'ok')
  await p.close()
}
await b.close()
