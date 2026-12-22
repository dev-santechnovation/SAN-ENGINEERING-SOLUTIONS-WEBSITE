// Integration test: real Express app + in-memory MongoDB. Run: npm run test:api
import assert from 'node:assert/strict'
import type { AddressInfo } from 'node:net'
import { MongoMemoryServer } from 'mongodb-memory-server'

process.env.CAREER_FEED = 'off' // tests must not call the live feed
process.env.ADMIN_TOKEN = 'test-token-0123456789abcdef'
const { createApp } = await import('../server/app.ts')
const { connectDb } = await import('../server/config/db.ts')
const mongoose = (await import('mongoose')).default

const mongo = await MongoMemoryServer.create()
assert.ok(await connectDb(mongo.getUri()), 'db connects')
const server = createApp({ serveStatic: false }).listen(0, '127.0.0.1')
await new Promise((ok) => server.once('listening', ok))
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
const auth = { Authorization: `Bearer ${process.env.ADMIN_TOKEN}` }
const j = (r: Response) => r.json() as Promise<any>

try {
  assert.deepEqual(await fetch(`${base}/api/health`).then(j), { ok: true, db: true, mail: false, admin: true })

  // contact form: validation, then store
  let r = await fetch(`${base}/api/contact`, { method: 'POST', body: new URLSearchParams({ name: '' }) })
  assert.equal(r.status, 400)
  const fd = new FormData()
  for (const [k, v] of Object.entries({ need: 'engineering', name: 'Asha', email: 'asha@example.com', message: 'Need CAD help' })) fd.set(k, v)
  fd.set('attachment', new Blob(['%PDF-1.4 hello']), 'brief.pdf')
  r = await fetch(`${base}/api/contact`, { method: 'POST', body: fd })
  assert.equal(r.status, 200, 'contact saved without SMTP')

  // resume requires a file; honeypot stores nothing
  const rf = new FormData()
  for (const [k, v] of Object.entries({ name: 'Ravi', email: 'ravi@example.com', phone: '9876543210', field: 'Automotive' })) rf.set(k, v)
  assert.equal((await fetch(`${base}/api/resume`, { method: 'POST', body: rf })).status, 400, 'resume needs file')
  rf.set('resume', new Blob(['resume bytes']), 'cv.pdf')
  assert.equal((await fetch(`${base}/api/resume`, { method: 'POST', body: rf })).status, 200)
  // applying for a specific job keeps the job name and id
  const jf = new FormData()
  for (const [k, v] of Object.entries({ name: 'Meena', email: 'meena@example.com', phone: '9876543210', field: 'Automotive', job: 'Creo & Solid Works', jobId: 'abc123' })) jf.set(k, v)
  jf.set('resume', new Blob(['cv']), 'meena.pdf')
  assert.equal((await fetch(`${base}/api/resume`, { method: 'POST', body: jf })).status, 200)
  const bot = new FormData()
  for (const [k, v] of Object.entries({ name: 'Bot', email: 'b@example.com', phone: '9876543210', program: 'x', website: 'spam.com' })) bot.set(k, v)
  assert.equal((await fetch(`${base}/api/training`, { method: 'POST', body: bot })).status, 200)

  // admin auth
  assert.equal((await fetch(`${base}/api/admin/submissions`)).status, 401)
  assert.equal((await fetch(`${base}/api/admin/submissions`, { headers: { Authorization: 'Bearer wrong' } })).status, 401)
  const list = await fetch(`${base}/api/admin/submissions`, { headers: auth }).then(j)
  assert.equal(list.total, 3, 'honeypot not stored')
  assert.equal(list.items.find((x: any) => x.name === 'Meena').fields.job, 'Creo & Solid Works')
  assert.equal(list.items[0].file, undefined, 'file bytes not listed')
  const resume = list.items.find((s: any) => s.name === 'Ravi')
  const file = await fetch(`${base}/api/admin/submissions/${resume._id}/file`, { headers: auth })
  assert.equal(await file.text(), 'resume bytes')
  assert.match(file.headers.get('content-disposition') ?? '', /cv\.pdf/)
  assert.equal((await fetch(`${base}/api/admin/submissions?kind=%7B%22%24ne%22%3A1%7D`, { headers: auth }).then(j)).total, 3, 'bad filter ignored')

  const p = await fetch(`${base}/api/admin/submissions/${resume._id}`, { method: 'PATCH', headers: { ...auth, 'Content-Type': 'application/json' }, body: '{"status":"closed"}' }).then(j)
  assert.equal(p.item.status, 'closed')
  assert.equal((await fetch(`${base}/api/admin/submissions/notanid`, { method: 'DELETE', headers: auth })).status, 400)

  // openings: public sees only active
  const post = (body: object) => fetch(`${base}/api/admin/openings`, { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  assert.equal((await post({ title: '' })).status, 400)
  const a = await post({ title: 'CAD Engineer', field: 'Automotive', location: 'Coimbatore' }).then(j)
  const b = await post({ title: 'Hidden', field: 'Aerospace', active: false }).then(j)
  assert.ok(a.opening._id && b.opening._id)
  const pub = await fetch(`${base}/api/openings`).then(j)
  assert.deepEqual(pub.openings.map((o: any) => o.title), ['CAD Engineer'])
  await fetch(`${base}/api/admin/openings/${a.opening._id}`, { method: 'DELETE', headers: auth })
  assert.equal((await fetch(`${base}/api/openings`).then(j)).openings.length, 0)

  console.log('all API checks passed')
} finally {
  server.close()
  await mongoose.disconnect()
  await mongo.stop()
}
