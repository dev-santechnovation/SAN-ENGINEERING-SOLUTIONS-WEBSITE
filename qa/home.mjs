import { chromium } from 'playwright'
import fs from 'node:fs'
const out = 'qa/shots/after'; fs.mkdirSync(out, { recursive: true })
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
const errs = []
p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200)))
p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message.slice(0, 200)))
await p.goto('http://localhost:5173/', { waitUntil: 'load' })
await p.waitForTimeout(400); await p.screenshot({ path: `${out}/hero-0400ms.png` })
await p.waitForTimeout(3600); await p.screenshot({ path: `${out}/hero-final.png` })
const info = await p.evaluate(() => ({ profile: document.documentElement.dataset.motion, H: document.documentElement.scrollHeight, lenis: document.documentElement.classList.contains('lenis') }))
console.log(info)
console.log('errors', [...new Set(errs)])
await b.close()
