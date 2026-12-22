import { chromium } from 'playwright'
const out = 'qa/shots/after/'
const results = []
const ok = (n, c, extra = '') => { results.push([c ? 'PASS' : 'FAIL', n, extra]); console.log(c ? 'PASS' : 'FAIL', n, extra) }
const b = await chromium.launch({ channel: 'chrome' })
const errs = []
async function newPage(opts = {}) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, ...opts })
  const p = await ctx.newPage()
  p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message.slice(0, 160)))
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errs.push(m.text().slice(0, 160)))
  return p
}
const base = 'http://localhost:5173'
const p = await newPage()
await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(2500)

// --- mega menu
await p.hover('header nav >> text=Engineering'); await p.waitForTimeout(700)
ok('engineering mega menu opens', await p.locator('#mega-eng').isVisible())
await p.screenshot({ path: out + 'mega-engineering.png' })
await p.keyboard.press('Escape'); await p.waitForTimeout(500)
ok('Escape closes mega menu', !(await p.locator('#mega-eng').count()))
await p.hover('header nav >> text=Industries'); await p.waitForTimeout(700)
ok('industries mega menu opens', await p.locator('#mega-ind').isVisible())
await p.hover('#mega-ind >> text=Aerospace'); await p.waitForTimeout(800)
await p.screenshot({ path: out + 'mega-industries.png' })
await p.mouse.move(700, 600); await p.waitForTimeout(600)

// --- search
await p.keyboard.press('Control+k'); await p.waitForTimeout(500)
ok('Ctrl+K opens command search', await p.locator('[role=dialog], input[type=search], input[placeholder*=earch]').first().isVisible())
await p.keyboard.press('Escape'); await p.waitForTimeout(400)

// --- route transition + history
await p.click('header nav >> text=About'); await p.waitForTimeout(1700)
ok('route -> /about-us', p.url().endsWith('/about-us'))
ok('about hero title visible', await p.locator('main h1').first().isVisible())
ok('scroll restored to top after navigation', (await p.evaluate(() => scrollY)) < 5)
await p.goBack(); await p.waitForTimeout(1500)
ok('back -> /', new URL(p.url()).pathname === '/')
await p.goForward(); await p.waitForTimeout(1500)
ok('forward -> /about-us', p.url().endsWith('/about-us'))

// --- direct refresh on deep route
await p.goto(base + '/industries', { waitUntil: 'load' }); await p.waitForTimeout(2200)
ok('direct load /industries shows explorer', await p.locator('#industries').first().isVisible().catch(() => false) || await p.locator('[role=tablist][aria-label=Industries]').count() > 0)
const tabs = p.locator('[role=tablist][aria-label=Industries] [role=tab]')
ok('industry explorer has 13 tabs', (await tabs.count()) === 13, 'count=' + await tabs.count())
await tabs.nth(0).scrollIntoViewIfNeeded(); await p.waitForTimeout(800)
await tabs.nth(1).click(); await p.waitForTimeout(1300)
ok('selecting Aerospace updates panel', (await p.locator('#ind-panel h3').first().textContent()) === 'Aerospace')
await tabs.nth(1).focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(900)
ok('ArrowDown moves to next industry', (await p.locator('#ind-panel h3').first().textContent()) === 'Agriculture Machinery')
await p.screenshot({ path: out + 'industry-explorer.png' })

// --- home: pinned engineering selection
await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(2500)
const top = await p.evaluate(() => document.querySelector('#services').getBoundingClientRect().top + scrollY)
await p.evaluate((y) => window.scrollTo(0, y), top); await p.waitForTimeout(1500)
await p.click('[data-nav] >> nth=3'); await p.waitForTimeout(2500)
const cur = await p.locator('[data-nav][aria-current=true]').first().textContent()
ok('pinned story: direct select jumps to service 04', /Manufacturing/i.test(cur || ''), cur?.trim())
await p.screenshot({ path: out + 'pinned-select.png' })

// --- 3D model
await p.evaluate(() => document.querySelector('#model').scrollIntoView()); await p.waitForTimeout(3500)
const hasCanvas = await p.locator('#model canvas').count()
ok('3D canvas rendered', hasCanvas === 1)
await p.click('button:has-text("Explode")'); await p.waitForTimeout(1900)
const ex = await p.evaluate(() => document.querySelector('#model div.relative.h-\\[460px\\], #model [class*="h-[460px]"]')?.__model?.state?.ex)
ok('explode animates parts apart', ex > 0.9, 'ex=' + ex)
await p.screenshot({ path: out + 'model-exploded.png' })
await p.click('button:has-text("Wireframe")'); await p.waitForTimeout(1400)
const wf = await p.evaluate(() => document.querySelector('#model [class*="h-[460px]"]')?.__model?.state?.wire)
ok('wireframe transition', wf > 0.9, 'wire=' + wf)
await p.screenshot({ path: out + 'model-wireframe.png' })
await p.click('button:has-text("Assemble")'); await p.waitForTimeout(1800)
await p.click('button:has-text("Reset")'); await p.waitForTimeout(1300)
const st = await p.evaluate(() => document.querySelector('#model [class*="h-[460px]"]')?.__model?.state)
ok('reset restores assembled solid', st && st.ex < 0.05 && st.wire < 0.05, JSON.stringify({ ex: st?.ex, wire: st?.wire }))
await p.locator('button[aria-label="Highlight Bearing set"]').dispatchEvent('click'); await p.waitForTimeout(500)
ok('hotspot selects component', await p.locator('[role=status]:has-text("Bearing set")').count() > 0)
await p.screenshot({ path: out + 'model-hotspot.png' })

// --- timeline (lives on About)
await p.goto('http://localhost:5173/about-us'); await p.waitForTimeout(2500)
const tTop = await p.evaluate(() => [...document.querySelectorAll('main section')].find((s) => s.getAttribute('aria-label') === 'Company journey').getBoundingClientRect().top + scrollY)
await p.evaluate((y) => window.scrollTo(0, y), tTop); await p.waitForTimeout(1500)
await p.click('nav[aria-label="Select a year"] >> text=2025'); await p.waitForTimeout(2600)
ok('timeline: selecting 2025 shows 2025 stage', (await p.locator('section[aria-label="Company journey"] p:has-text("2025")').count()) > 0)
await p.screenshot({ path: out + 'timeline-2025.png' })
await p.goto('http://localhost:5173/'); await p.waitForTimeout(2000)

// --- mobile menu
const m = await newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
await m.goto(base + '/', { waitUntil: 'load' }); await m.waitForTimeout(2200)
await m.click('button[aria-label="Open menu"]'); await m.waitForTimeout(1500)
ok('mobile menu opens full-screen', await m.locator('#mobile-menu').isVisible())
await m.screenshot({ path: out + 'mobile-menu.png' })
await m.click('#mobile-menu >> text=Training'); await m.waitForTimeout(1700)
ok('mobile menu navigates + closes', m.url().endsWith('/training-services') && !(await m.locator('#mobile-menu').count()))
await m.goto(base + '/', { waitUntil: 'load' }); await m.waitForTimeout(2000)
await m.evaluate(() => document.querySelector('#model').scrollIntoView()); await m.waitForTimeout(1200)
await m.click('text=Launch interactive model'); await m.waitForTimeout(3500)
ok('mobile: opt-in 3D launches', (await m.locator('#model canvas').count()) === 1)
const ovf = await m.evaluate(() => document.documentElement.scrollWidth - innerWidth)
ok('mobile: no horizontal overflow', ovf <= 1, 'overflow=' + ovf)

// --- reduced motion
const r = await newPage({ reducedMotion: 'reduce' })
await r.goto(base + '/', { waitUntil: 'load' }); await r.waitForTimeout(1800)
ok('reduced: profile = reduced', (await r.evaluate(() => document.documentElement.dataset.motion)) === 'reduced')
ok('reduced: headline visible immediately', await r.locator('h1').first().isVisible() && (await r.evaluate(() => getComputedStyle(document.querySelector('h1')).visibility)) === 'visible')
ok('reduced: no Lenis smooth scroll', !(await r.evaluate(() => document.documentElement.classList.contains('lenis'))))
ok('reduced: 3D not auto-started', (await r.locator('canvas').count()) === 0)
const rt = await r.evaluate(() => [...document.querySelectorAll('main section')].map((s) => s.getAttribute('aria-label')).join('|'))
ok('reduced: stacked engineering list present', /Engineering capabilities/.test(rt))
await r.screenshot({ path: out + 'reduced-home.png' })

// --- WebGL failure fallback
const w = await b.newContext({ viewport: { width: 1440, height: 900 } })
await w.addInitScript(() => { const o = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { if (/webgl/.test(t)) return null; return o.call(this, t, ...a) } })
const wp = await w.newPage(); wp.on('pageerror', (e) => errs.push('PAGEERR ' + e.message))
await wp.goto(base + '/', { waitUntil: 'load' }); await wp.waitForTimeout(2000)
await wp.evaluate(() => document.querySelector('#model').scrollIntoView()); await wp.waitForTimeout(3500)
ok('WebGL failure -> still image fallback', await wp.locator('text=could not start WebGL').count() > 0)

console.log('\nconsole/page errors:', [...new Set(errs)])
console.log(`${results.filter((r) => r[0] === 'PASS').length}/${results.length} passed`)
await b.close()
