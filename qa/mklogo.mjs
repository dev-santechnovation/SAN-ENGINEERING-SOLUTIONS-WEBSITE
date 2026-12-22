import { chromium } from 'playwright'
import fs from 'node:fs'
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage()
await p.goto('http://localhost:5173/')
const d = await p.evaluate(async () => { const i = new Image(); i.src = '/san-logo.png'; await i.decode(); const c = document.createElement('canvas'); c.width = 720; c.height = Math.round(720 * i.naturalHeight / i.naturalWidth); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/webp', 0.92) })
fs.writeFileSync('public/san-logo-color.webp', Buffer.from(d.split(',')[1], 'base64')); console.log(fs.statSync('public/san-logo-color.webp').size)
await b.close()
