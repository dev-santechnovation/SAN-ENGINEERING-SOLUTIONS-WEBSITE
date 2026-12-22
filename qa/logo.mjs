import { chromium } from 'playwright'
import fs from 'node:fs'
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage()
await p.goto('http://localhost:5173/')
const data = await p.evaluate(async () => {
  const img = new Image(); img.src = '/san-logo.png'; await img.decode()
  const W = 900, H = Math.round(900 * img.naturalHeight / img.naturalWidth)
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const x = c.getContext('2d'); x.drawImage(img, 0, 0, W, H)
  const d = x.getImageData(0, 0, W, H)
  const out = {}
  for (const mode of ['white', 'color']) {
    const cc = document.createElement('canvas'); cc.width = W; cc.height = H
    const cx = cc.getContext('2d'); const o = cx.createImageData(W, H)
    for (let i = 0; i < d.data.length; i += 4) {
      const r = d.data[i], g = d.data[i + 1], bl = d.data[i + 2]
      const a = Math.min(255, Math.max(0, (255 - Math.min(r, g, bl)) * 1.25))
      if (mode === 'white') { o.data[i] = 255; o.data[i + 1] = 255; o.data[i + 2] = 255 } else { o.data[i] = r; o.data[i + 1] = g; o.data[i + 2] = bl }
      o.data[i + 3] = a
    }
    cx.putImageData(o, 0, 0); out[mode] = cc.toDataURL('image/png')
  }
  return out
})
fs.writeFileSync('public/san-logo-white.png', Buffer.from(data.white.split(',')[1], 'base64'))
console.log('ok', fs.statSync('public/san-logo-white.png').size)
await b.close()
