import { chromium } from 'playwright'
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.goto('http://localhost:5173/contact-us', { waitUntil: 'load' }); await p.waitForTimeout(2500)
await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(1500)
await p.screenshot({ path: 'qa/shots/after/footer.png' })
await b.close()
