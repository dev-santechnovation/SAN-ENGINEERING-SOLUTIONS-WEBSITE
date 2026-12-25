import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { BlogAdmin } from '../components/admin/BlogAdmin'
import { ProjectAdmin } from '../components/admin/ProjectAdmin'
import { careerFields } from '../content/forms'
import { Req } from '../components/FormField'
import { siteDefaults } from '../lib/siteContent'
import type { ContactContent, Leadership, Testimonial } from '../lib/siteContent'

interface Submission {
  _id: string
  kind: 'contact' | 'training' | 'resume'
  status: 'new' | 'in-progress' | 'shortlisted' | 'closed'
  notes?: string
  owner?: string
  replies?: { at: string; by: string; subject: string; body: string }[]
  name: string
  email: string
  phone?: string
  fields: Record<string, string>
  hasFile: boolean
  mailed: boolean
  createdAt: string
}
interface Opening {
  _id: string
  title: string
  field: string
  client?: string
  location?: string
  experience?: string
  employmentType?: string
  description?: string
  closesAt?: string | null
  active: boolean
}

const KEY = 'san-admin-token'
const btn = 'rounded-[4px] border border-rule bg-white px-3 py-1.5 text-sm font-semibold text-navy hover:bg-pale'
const input = 'w-full rounded-[4px] border border-rule bg-white px-3 py-2 text-sm'

async function api<T>(token: string, path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api/admin${path}`, {
    ...init,
    headers: { ...(init.body ? { 'Content-Type': 'application/json' } : {}), Authorization: `Bearer ${token}` },
  })
  const json = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (res.status === 401) {
    // Session expired (or never valid): back to the sign-in screen.
    sessionStorage.removeItem(KEY)
    window.location.reload()
    throw new Error('Session expired. Please sign in again.')
  }
  if (!res.ok) throw new Error(json.error ?? `Request failed (${res.status})`)
  return json
}

async function saveAs(token: string, path: string, fallback: string) {
  const res = await fetch(`/api/admin${path}`, { headers: { Authorization: `Bearer ${token}` } })
  if (!res.ok) return alert('Download failed')
  const name = /filename="([^"]+)"/.exec(res.headers.get('content-disposition') ?? '')?.[1] ?? fallback
  const url = URL.createObjectURL(await res.blob())
  Object.assign(document.createElement('a'), { href: url, download: name }).click()
  URL.revokeObjectURL(url)
}

async function downloadFile(token: string, id: string) {
  const res = await fetch(`/api/admin/submissions/${id}/file`, { headers: { Authorization: `Bearer ${token}` } })
  if (!res.ok) return alert('File not found')
  const cd = res.headers.get('content-disposition') ?? ''
  const name = /filename="([^"]+)"/.exec(cd)?.[1] ?? 'attachment'
  const url = URL.createObjectURL(await res.blob())
  const a = Object.assign(document.createElement('a'), { href: url, download: name })
  a.click()
  URL.revokeObjectURL(url)
}

function Submissions({ token }: { token: string }) {
  const [items, setItems] = useState<Submission[]>([])
  const [kind, setKind] = useState('')
  const [status, setStatus] = useState('')
  const [q, setQ] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [replyFor, setReplyFor] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const load = useCallback(() => {
    const q = new URLSearchParams({ page: String(page) })
    if (kind) q.set('kind', kind)
    if (status) q.set('status', status)
    if (search) q.set('q', search)
    if (from) q.set('from', from)
    if (to) q.set('to', to)
    api<{ items: Submission[]; pages: number }>(token, `/submissions?${q}`)
      .then((j) => {
        setItems(j.items)
        setPages(j.pages)
        setError('')
      })
      .catch((e: Error) => setError(e.message))
  }, [token, kind, status, page, search, from, to])
  useEffect(load, [load])

  const setItemStatus = (id: string, s: string) =>
    api(token, `/submissions/${id}`, { method: 'PATCH', body: JSON.stringify({ status: s }) }).then(load)
  const remove = (id: string) => {
    if (confirm('Delete this submission permanently?')) api(token, `/submissions/${id}`, { method: 'DELETE' }).then(load)
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <select className={`${input} !w-auto`} value={kind} onChange={(e) => { setKind(e.target.value); setPage(1) }}>
          <option value="">All types</option>
          <option value="contact">Contact</option>
          <option value="training">Training</option>
          <option value="resume">Resume</option>
        </select>
        <select className={`${input} !w-auto`} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }}>
          <option value="">Any status</option>
          <option value="new">New</option>
          <option value="in-progress">In progress</option>
          <option value="shortlisted">Shortlisted</option>
          <option value="closed">Closed</option>
        </select>
        <input className={`${input} !w-56`} placeholder="Search name, email, phone, notes" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (setSearch(q), setPage(1))} />
        <label className="flex items-center gap-1 text-xs text-steel">From <input type="date" className={`${input} !w-auto`} value={from} onChange={(e) => { setFrom(e.target.value); setPage(1) }} /></label>
        <label className="flex items-center gap-1 text-xs text-steel">To <input type="date" className={`${input} !w-auto`} value={to} onChange={(e) => { setTo(e.target.value); setPage(1) }} /></label>
        <button className={btn} onClick={() => { setSearch(q); setPage(1); load() }}>Search</button>
        <button className={btn} onClick={() => { setQ(''); setSearch(''); setFrom(''); setTo(''); setKind(''); setStatus(''); setPage(1) }}>Clear</button>
        <button className={btn} onClick={() => saveAs(token, `/submissions-export?${new URLSearchParams({ ...(kind && { kind }), ...(status && { status }), ...(search && { q: search }), ...(from && { from }), ...(to && { to }) })}`, 'san-submissions.csv')}>Download CSV</button>
      </div>
      {error && <p className="mt-4 font-semibold text-navy">{error}</p>}
      <ul className="mt-5 divide-y divide-rule border-y border-rule">
        {items.map((s) => (
          <li key={s._id} className="grid gap-3 py-4 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-bold text-ink">{s.name} <span className="ml-1 rounded bg-pale px-2 py-0.5 text-xs font-semibold text-navy">{s.kind}</span></p>
              <p className="text-sm text-steel">{s.email}{s.phone ? ` · ${s.phone}` : ''}</p>
              <p className="mt-1 text-xs text-steel">
                {new Date(s.createdAt).toLocaleString()} · {s.mailed ? 'emailed' : 'not emailed'}
              </p>
            </div>
            <dl className="grid gap-1 text-sm lg:col-span-5">
              {Object.entries(s.fields).map(([k, v]) => (
                <div key={k} className="flex gap-2">
                  <dt className="shrink-0 font-semibold text-ink">{k}:</dt>
                  <dd className="whitespace-pre-line break-words text-steel">{String(v)}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-start gap-2 lg:col-span-3 lg:justify-end">
              <select className={`${input} !w-auto`} value={s.status} onChange={(e) => setItemStatus(s._id, e.target.value)}>
                <option value="new">New</option>
                <option value="in-progress">In progress</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="closed">Closed</option>
              </select>
              {s.hasFile && <button className={btn} onClick={() => downloadFile(token, s._id)}>Download file</button>}
              <button className={btn} onClick={() => remove(s._id)}>Delete</button>
            </div>
            <div className="flex flex-wrap items-center gap-2 lg:col-span-12">
              <input
                key={`${s._id}-o-${s.owner ?? ''}`}
                defaultValue={s.owner ?? ''}
                maxLength={80}
                placeholder="Assigned to (name)"
                className={`${input} !w-52`}
                onBlur={(e) => e.target.value.trim() !== (s.owner ?? '') && api(token, `/submissions/${s._id}`, { method: 'PATCH', body: JSON.stringify({ owner: e.target.value }) }).then(load)}
              />
              <button className={btn} onClick={() => setReplyFor(replyFor === s._id ? null : s._id)}>{replyFor === s._id ? 'Close reply' : 'Reply by email'}</button>
              {(s.replies?.length ?? 0) > 0 && <span className="text-xs text-steel">{s.replies!.length} repl{s.replies!.length === 1 ? 'y' : 'ies'} sent, last {new Date(s.replies![s.replies!.length - 1].at).toLocaleString()}</span>}
            </div>
            {replyFor === s._id && (
              <form
                className="grid gap-2 border border-rule bg-slate-bg p-3 lg:col-span-12"
                onSubmit={async (e) => {
                  e.preventDefault()
                  const f = new FormData(e.currentTarget)
                  try {
                    await api(token, `/submissions/${s._id}/reply`, { method: 'POST', body: JSON.stringify({ subject: f.get('subject'), body: f.get('body') }) })
                    setReplyFor(null)
                    load()
                  } catch (err) {
                    setError((err as Error).message)
                  }
                }}
              >
                <p className="text-xs text-steel">Sends to {s.email} from the support mailbox.</p>
                <input name="subject" required className={input} placeholder="Subject *" defaultValue={`Re: your enquiry to SAN Engineering Solutions`} />
                <textarea name="body" required rows={5} className={input} placeholder={`Message *\n\nHi ${s.name},`} />
                <button className="justify-self-start rounded-[4px] bg-navy px-5 py-2 font-semibold text-white hover:bg-blue">Send email</button>
              </form>
            )}
            <div className="lg:col-span-12">
              <textarea
                key={`${s._id}-${s.notes ?? ''}`}
                defaultValue={s.notes ?? ''}
                rows={2}
                maxLength={2000}
                placeholder="Internal notes (not visible to the applicant). Click away to save."
                className={input}
                onBlur={(e) => {
                  if (e.target.value.trim() !== (s.notes ?? '')) {
                    api(token, `/submissions/${s._id}`, { method: 'PATCH', body: JSON.stringify({ notes: e.target.value }) }).then(load).catch((err: Error) => setError(err.message))
                  }
                }}
              />
            </div>
          </li>
        ))}
        {items.length === 0 && !error && <li className="py-6 text-steel">Nothing here yet.</li>}
      </ul>
      {pages > 1 && (
        <div className="mt-4 flex items-center gap-3 text-sm">
          <button className={btn} disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button className={btn} disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </div>
  )
}

interface FeedJob {
  _id: string
  title: string
  field: string
  client: string
  location: string
  experience: string
  employmentType: string
  deadline: string
  openings: number
}

function FeedOpenings({ token }: { token: string }) {
  const [jobs, setJobs] = useState<FeedJob[] | null>(null)
  const [q, setQ] = useState('')
  const [error, setError] = useState('')
  useEffect(() => {
    api<{ openings: FeedJob[] }>(token, '/feed-openings').then((j) => setJobs(j.openings)).catch((e: Error) => setError(e.message))
  }, [token])
  const list = (jobs ?? []).filter((j) => `${j.title} ${j.client} ${j.location} ${j.field}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="!text-xl">Live jobs from Career Connect AI {jobs && <span className="text-sm font-normal text-steel">({list.length} of {jobs.length})</span>}</h2>
        <input className={`${input} !w-64`} placeholder="Search title, client, location" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <p className="mt-1 text-xs text-steel">Read-only. These come from the Career Connect AI feed and are managed there.</p>
      {error && <p className="mt-3 font-semibold text-navy">{error}</p>}
      <div className="mt-3 overflow-x-auto border border-rule">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-pale text-navy">
            <tr>{['Title', 'Client', 'Field', 'Location', 'Experience', 'Type', 'Posts', 'Deadline'].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {list.map((j) => (
              <tr key={j._id}>
                <td className="px-3 py-2 font-semibold text-ink">{j.title}</td>
                <td className="px-3 py-2">{j.client || 'SAN'}</td>
                <td className="px-3 py-2">{j.field}</td>
                <td className="px-3 py-2">{j.location}</td>
                <td className="px-3 py-2">{j.experience}</td>
                <td className="px-3 py-2">{j.employmentType}</td>
                <td className="px-3 py-2">{j.openings || ''}</td>
                <td className="px-3 py-2">{j.deadline ? String(j.deadline).slice(0, 10) : ''}</td>
              </tr>
            ))}
            {jobs && list.length === 0 && <tr><td colSpan={8} className="px-3 py-6 text-steel">No jobs match.</td></tr>}
            {!jobs && !error && <tr><td colSpan={8} className="px-3 py-6 text-steel">Loading…</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

interface Summary {
  submissions: { total: number; last7days: number; byKind: Record<string, number>; byStatus: Record<string, number>; latest: { _id: string; kind: string; name: string; email: string; status: string; createdAt: string }[] }
  openings: { created: number; hidden: number; feed: number; byClient: Record<string, number> }
  system: { mail: boolean; mailTo: string }
  perWeek: { week: string; n: number }[]
  health: { db: boolean; mail: boolean; notEmailed: number; feed: { at: number; count: number; atsConfigured: boolean; atsOk: boolean | null; atsError: string; publicError: string } }
}

function Overview({ token }: { token: string }) {
  const [s, setS] = useState<Summary | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    api<Summary>(token, '/summary').then(setS).catch((e: Error) => setError(e.message))
  }, [token])
  if (error) return <p className="font-semibold text-navy">{error}</p>
  if (!s) return <p className="text-steel">Loading…</p>
  const card = (label: string, value: string | number) => (
    <div className="rounded-[6px] border border-rule bg-white p-4">
      <p className="text-2xl font-bold text-blue">{value}</p>
      <p className="text-xs text-steel">{label}</p>
    </div>
  )
  const clients = Object.entries(s.openings.byClient).sort((a, b) => b[1] - a[1])
  return (
    <div className="grid gap-8">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {card('Submissions (all)', s.submissions.total)}
        {card('Last 7 days', s.submissions.last7days)}
        {card('Jobs created here (live)', s.openings.created)}
        {card('Live jobs from Career Connect AI', s.openings.feed)}
        {card('Contact enquiries', s.submissions.byKind.contact ?? 0)}
        {card('Resumes', s.submissions.byKind.resume ?? 0)}
        {card('Training enquiries', s.submissions.byKind.training ?? 0)}
        {card('Hidden jobs', s.openings.hidden)}
      </div>
      <div className="border border-rule bg-white p-4">
        <h2 className="!text-xl">Submissions per week (last 8 weeks)</h2>
        <div className="mt-4 flex h-32 items-end gap-3">
          {s.perWeek.map((w) => (
            <div key={w.week} className="flex flex-1 flex-col items-center justify-end gap-1" title={`${w.n} in week of ${w.week}`}>
              <span className="text-xs font-bold text-blue">{w.n}</span>
              <div className="w-full rounded-t bg-gradient-to-t from-blue to-cyan" style={{ height: `${Math.max(6, (w.n / Math.max(...s.perWeek.map((x) => x.n), 1)) * 80)}px` }} />
              <span className="text-[12px] text-steel">{w.week.slice(5)}</span>
            </div>
          ))}
          {s.perWeek.length === 0 && <p className="text-sm text-steel">No submissions yet.</p>}
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="!text-xl">By status</h2>
          <ul className="mt-2 divide-y divide-rule border-y border-rule text-sm">
            {['new', 'in-progress', 'shortlisted', 'closed'].map((k) => (
              <li key={k} className="flex justify-between py-2"><span className="capitalize">{k.replace('-', ' ')}</span><b>{s.submissions.byStatus[k] ?? 0}</b></li>
            ))}
          </ul>
          <h2 className="mt-6 !text-xl">Latest submissions</h2>
          <ul className="mt-2 divide-y divide-rule border-y border-rule text-sm">
            {s.submissions.latest.map((l) => (
              <li key={l._id} className="py-2">
                <b>{l.name}</b> <span className="text-steel">({l.kind}, {l.status})</span>
                <br />
                <span className="text-xs text-steel">{l.email} · {new Date(l.createdAt).toLocaleString()}</span>
              </li>
            ))}
            {s.submissions.latest.length === 0 && <li className="py-3 text-steel">None yet.</li>}
          </ul>
        </div>
        <div>
          <h2 className="!text-xl">Jobs by client</h2>
          <ul className="mt-2 divide-y divide-rule border-y border-rule text-sm">
            {clients.map(([c, n]) => <li key={c} className="flex justify-between py-2"><span>{c}</span><b>{n}</b></li>)}
            {clients.length === 0 && <li className="py-3 text-steel">No feed jobs right now.</li>}
          </ul>
          <h2 className="mt-6 !text-xl">System health</h2>
          <ul className="mt-2 divide-y divide-rule border-y border-rule text-sm">
            {([
              ['Database', s.health.db ? 'ok' : 'down', s.health.db],
              ['Email notifications', s.health.mail ? `on, sent to ${s.system.mailTo}` : 'off', s.health.mail],
              ['Emails that failed to send', String(s.health.notEmailed), s.health.notEmailed === 0],
              ['Public jobs feed', s.health.feed.publicError ? `error: ${s.health.feed.publicError}` : `${s.health.feed.count} jobs${s.health.feed.at ? `, synced ${new Date(s.health.feed.at).toLocaleTimeString()}` : ''}`, !s.health.feed.publicError],
              ['ATS jobs API', !s.health.feed.atsConfigured ? 'not configured' : s.health.feed.atsOk ? 'connected' : `error: ${s.health.feed.atsError || 'unknown'}`, !s.health.feed.atsConfigured || Boolean(s.health.feed.atsOk)],
            ] as [string, string, boolean][]).map(([k, v, ok]) => (
              <li key={k} className="flex justify-between gap-3 py-2"><span>{k}</span><b className={ok ? 'text-blue' : 'text-red-700'}>{v}</b></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function Openings({ token }: { token: string }) {
  const [items, setItems] = useState<Opening[]>([])
  const [editing, setEditing] = useState<string | null>(null)
  const [error, setError] = useState('')
  const load = useCallback(() => {
    api<{ openings: Opening[] }>(token, '/openings').then((j) => setItems(j.openings)).catch((e: Error) => setError(e.message))
  }, [token])
  useEffect(load, [load])

  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const body = Object.fromEntries(new FormData(form).entries())
    try {
      await api(token, '/openings', { method: 'POST', body: JSON.stringify(body) })
      form.reset()
      setError('')
      load()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <div>
      <form onSubmit={add} className="grid gap-3 border border-rule bg-slate-bg p-5 sm:grid-cols-2">
        <input name="title" required placeholder="Job title *" className={input} />
        <select name="field" required className={input} defaultValue="">
          <option value="" disabled>Field *</option>
          {careerFields.map((f) => <option key={f}>{f}</option>)}
        </select>
        <input name="client" placeholder="Client (e.g. HCL Technologies). Leave empty for SAN's own opening" className={`${input} sm:col-span-2`} />
        <input name="location" placeholder="Location" className={input} />
        <input name="experience" placeholder="Experience (e.g. 2-5 Years)" className={input} />
        <input name="employmentType" placeholder="Type (Permanent / Contract)" className={input} />
        <label className="text-xs font-semibold text-steel sm:col-span-2">Closing date (optional, the job hides itself after this day)
          <input name="closesAt" type="date" className={`${input} mt-1 !w-auto`} />
        </label>
        <textarea name="description" placeholder="Description" rows={3} className={`${input} sm:col-span-2`} />
        <button className="rounded-[4px] bg-navy px-5 py-2 font-semibold text-white hover:bg-blue sm:col-span-2 sm:justify-self-start">Add opening</button>
      </form>
      {error && <p className="mt-4 font-semibold text-navy">{error}</p>}
      <ul className="mt-5 divide-y divide-rule border-y border-rule">
        {items.map((o) => editing === o._id ? (
          <li key={o._id} className="py-4">
            <form
              className="grid gap-3 border border-rule bg-slate-bg p-4 sm:grid-cols-2"
              onSubmit={async (e) => {
                e.preventDefault()
                const body = Object.fromEntries(new FormData(e.currentTarget).entries())
                try {
                  await api(token, `/openings/${o._id}`, { method: 'PUT', body: JSON.stringify(body) })
                  setEditing(null)
                  setError('')
                  load()
                } catch (err) {
                  setError((err as Error).message)
                }
              }}
            >
              <input name="title" required aria-label="Job title" title="Job title (required)" defaultValue={o.title} className={input} />
              <select name="field" required defaultValue={o.field} className={input}>{careerFields.map((f) => <option key={f}>{f}</option>)}</select>
              <input name="client" defaultValue={o.client ?? ''} placeholder="Client (empty = SAN)" className={`${input} sm:col-span-2`} />
              <input name="location" defaultValue={o.location ?? ''} placeholder="Location" className={input} />
              <input name="experience" defaultValue={o.experience ?? ''} placeholder="Experience" className={input} />
              <input name="employmentType" defaultValue={o.employmentType ?? ''} placeholder="Type" className={input} />
              <input name="closesAt" type="date" defaultValue={o.closesAt ? o.closesAt.slice(0, 10) : ''} className={input} />
              <textarea name="description" defaultValue={o.description ?? ''} rows={4} className={`${input} sm:col-span-2`} />
              <div className="flex gap-2 sm:col-span-2">
                <button className="rounded-[4px] bg-navy px-5 py-2 font-semibold text-white hover:bg-blue">Save</button>
                <button type="button" className={btn} onClick={() => setEditing(null)}>Cancel</button>
              </div>
            </form>
          </li>
        ) : (
          <li key={o._id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <p className="font-bold text-ink">{o.title} {!o.active && <span className="text-xs font-normal text-steel">(hidden)</span>}</p>
              <p className="text-xs text-steel">{[o.client ? `Client: ${o.client}` : 'SAN opening', o.field, o.location, o.experience, o.employmentType, o.closesAt ? `closes ${o.closesAt.slice(0, 10)}` : ''].filter(Boolean).join(' · ')}</p>
            </div>
            <div className="flex gap-2">
              <button className={btn} onClick={() => setEditing(o._id)}>Edit</button>
              <button className={btn} onClick={() => api(token, `/openings/${o._id}`, { method: 'PUT', body: JSON.stringify({ active: !o.active }) }).then(load)}>
                {o.active ? 'Hide' : 'Show'}
              </button>
              <button className={btn} onClick={() => confirm('Delete this opening?') && api(token, `/openings/${o._id}`, { method: 'DELETE' }).then(load)}>Delete</button>
            </div>
          </li>
        ))}
        {items.length === 0 && <li className="py-6 text-steel">No openings created here yet.</li>}
      </ul>
      <FeedOpenings token={token} />
    </div>
  )
}


function SaveBar({ onSave, onReset, msg }: { onSave: () => void; onReset: () => void; msg: string }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button className="rounded-[4px] bg-navy px-5 py-2 font-semibold text-white hover:bg-blue" onClick={onSave}>Save changes</button>
      <button className={btn} onClick={() => confirm('Remove your edits and go back to the built-in text?') && onReset()}>Reset to default</button>
      {msg && <span className="text-sm font-semibold text-blue">{msg}</span>}
    </div>
  )
}

function SiteContent({ token }: { token: string }) {
  const [contact, setContact] = useState<ContactContent>(siteDefaults.contact)
  const [tests, setTests] = useState<Testimonial[]>(siteDefaults.testimonials)
  const [lead, setLead] = useState<Leadership>(siteDefaults.leadership)
  const [msg, setMsg] = useState<Record<string, string>>({})
  const [error, setError] = useState('')

  const load = useCallback(() => {
    api<{ content: { contact?: ContactContent; testimonials?: Testimonial[]; leadership?: Leadership } }>(token, '/content')
      .then(({ content }) => {
        setContact(content.contact ?? siteDefaults.contact)
        setTests(content.testimonials ?? siteDefaults.testimonials)
        setLead(content.leadership ?? siteDefaults.leadership)
      })
      .catch((e: Error) => setError(e.message))
  }, [token])
  useEffect(load, [load])

  const save = (key: string, value: unknown) =>
    api(token, `/content/${key}`, { method: 'PUT', body: JSON.stringify({ value }) })
      .then(() => { setMsg({ [key]: 'Saved. Live on the site now.' }); setError('') })
      .catch((e: Error) => setError(e.message))
  const reset = (key: string) =>
    api(token, `/content/${key}`, { method: 'DELETE' }).then(() => { setMsg({ [key]: 'Back to default.' }); load() })

  async function upload(file: File | undefined) {
    if (!file) return
    const dataUrl = await new Promise<string>((ok) => {
      const r = new FileReader()
      r.onload = () => ok(String(r.result))
      r.readAsDataURL(file)
    })
    try {
      const j = await api<{ url: string }>(token, '/media', { method: 'POST', body: JSON.stringify({ dataUrl }) })
      setLead({ ...lead, photo: j.url })
      setError('')
    } catch (e) {
      setError((e as Error).message)
    }
  }

  const set = <K extends keyof ContactContent>(k: K, v: ContactContent[K]) => setContact({ ...contact, [k]: v })
  const box = 'border border-rule bg-white p-5'

  return (
    <div className="grid gap-8">
      {error && <p className="font-semibold text-navy">{error}</p>}

      <section className={box}>
        <h2 className="!text-xl">Contact details</h2>
        <p className="text-xs text-steel">Shown in the footer, the Contact page, the About page and the Home page call-to-action.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold text-ink">Email<Req /><input className={input} required value={contact.email} onChange={(e) => set('email', e.target.value)} /></label>
          <label className="text-sm font-semibold text-ink">Working hours<input className={input} value={contact.hours} onChange={(e) => set('hours', e.target.value)} /></label>
          <label className="text-sm font-semibold text-ink">Phone numbers (one per line)
            <textarea className={input} rows={2} value={contact.phones.join('\n')} onChange={(e) => set('phones', e.target.value.split('\n').map((x) => x.trim()).filter(Boolean))} />
          </label>
          <label className="text-sm font-semibold text-ink">GSTIN<input className={input} value={contact.gstin ?? ''} onChange={(e) => set('gstin', e.target.value)} /></label>
        </div>
        <h3 className="mt-5 text-base font-bold text-ink">Offices</h3>
        {contact.offices.map((o, i) => (
          <div key={i} className="mt-2 grid gap-2 border border-rule p-3 sm:grid-cols-4">
            {(['city', 'street', 'locality', 'postalCode'] as const).map((f) => (
              <input key={f} className={`${input} ${f === 'street' ? 'sm:col-span-2' : ''}`} placeholder={f === 'city' || f === 'street' ? `${f} *` : f} required={f === 'city' || f === 'street'} value={o[f]}
                onChange={(e) => set('offices', contact.offices.map((x, j) => (j === i ? { ...x, [f]: e.target.value } : x)))} />
            ))}
            <button className={btn} onClick={() => set('offices', contact.offices.filter((_, j) => j !== i))}>Remove office</button>
          </div>
        ))}
        <button className={`${btn} mt-2`} onClick={() => set('offices', [...contact.offices, { city: '', street: '', locality: '', postalCode: '' }])}>Add office</button>
        <SaveBar onSave={() => save('contact', contact)} onReset={() => reset('contact')} msg={msg.contact ?? ''} />
      </section>

      <section className={box}>
        <h2 className="!text-xl">Testimonials</h2>
        <p className="text-xs text-steel">Shown on the Home page. Untick "Show" to hide one without deleting it. Use real, approved client quotes only.</p>
        {tests.map((t, i) => (
          <div key={i} className="mt-3 grid gap-2 border border-rule p-3">
            <textarea className={input} rows={2} placeholder="Quote *" required value={t.quote} onChange={(e) => setTests(tests.map((x, j) => (j === i ? { ...x, quote: e.target.value } : x)))} />
            <div className="flex flex-wrap items-center gap-3">
              <input className={`${input} !w-auto min-w-64 flex-1`} placeholder="Credit *, e.g. Engineering Manager, automotive client" required value={t.by} onChange={(e) => setTests(tests.map((x, j) => (j === i ? { ...x, by: e.target.value } : x)))} />
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={t.visible} onChange={(e) => setTests(tests.map((x, j) => (j === i ? { ...x, visible: e.target.checked } : x)))} /> Show</label>
              <button className={btn} onClick={() => setTests(tests.filter((_, j) => j !== i))}>Delete</button>
            </div>
          </div>
        ))}
        <button className={`${btn} mt-3`} onClick={() => setTests([...tests, { quote: '', by: '', visible: true }])}>Add testimonial</button>
        <SaveBar onSave={() => save('testimonials', tests.filter((t) => t.quote.trim() && t.by.trim()))} onReset={() => reset('testimonials')} msg={msg.testimonials ?? ''} />
      </section>

      <section className={box}>
        <h2 className="!text-xl">Leadership profile (About page)</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-[160px_1fr]">
          <div>
            <img src={lead.photo} alt="" className="h-48 w-full rounded border border-rule object-cover" />
            <label className={`${btn} mt-2 block cursor-pointer text-center`}>
              Change photo
              <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
            </label>
            <p className="mt-1 text-[13px] text-steel">PNG, JPG or WebP, up to 3 MB.</p>
          </div>
          <div className="grid gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={input} placeholder="Name *" required value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} />
              <input className={input} placeholder="Title" value={lead.title} onChange={(e) => setLead({ ...lead, title: e.target.value })} />
            </div>
            <textarea className={input} rows={10} placeholder="Biography (blank line between paragraphs)" value={lead.bio} onChange={(e) => setLead({ ...lead, bio: e.target.value })} />
          </div>
        </div>
        <SaveBar onSave={() => save('leadership', lead)} onReset={() => reset('leadership')} msg={msg.leadership ?? ''} />
      </section>
    </div>
  )
}

function Activity({ token }: { token: string }) {
  const [items, setItems] = useState<{ _id: string; at: string; user: string; action: string; target?: string }[]>([])
  const [error, setError] = useState('')
  useEffect(() => {
    api<{ items: typeof items }>(token, '/activity').then((j) => setItems(j.items)).catch((e: Error) => setError(e.message))
  }, [token])
  return (
    <div>
      <p className="text-sm text-steel">The last 200 admin actions: sign-ins, edits, deletes, replies and exports.</p>
      {error && <p className="mt-3 font-semibold text-navy">{error}</p>}
      <ul className="mt-3 divide-y divide-rule border-y border-rule text-sm">
        {items.map((a) => (
          <li key={a._id} className="flex flex-wrap justify-between gap-2 py-2">
            <span><b>{a.action}</b>{a.target ? <span className="text-steel"> · {a.target}</span> : null}</span>
            <span className="text-xs text-steel">{a.user} · {new Date(a.at).toLocaleString()}</span>
          </li>
        ))}
        {items.length === 0 && !error && <li className="py-6 text-steel">Nothing recorded yet.</li>}
      </ul>
    </div>
  )
}

function Settings({ token }: { token: string }) {
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  async function change(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    if (f.get('next') !== f.get('again')) return setError('The new passwords do not match')
    try {
      await api(token, '/change-password', { method: 'POST', body: JSON.stringify({ current: f.get('current'), next: f.get('next') }) })
      form.reset()
      setError('')
      setMsg('Password changed. Use it next time you sign in.')
    } catch (err) {
      setMsg('')
      setError((err as Error).message)
    }
  }
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section className="border border-rule bg-white p-5">
        <h2 className="!text-xl">Change password</h2>
        <form onSubmit={change} className="mt-3 grid gap-3">
          <input name="current" type="password" required placeholder="Current password *" autoComplete="current-password" className={input} />
          <input name="next" type="password" required minLength={8} placeholder="New password * (8+ characters)" autoComplete="new-password" className={input} />
          <input name="again" type="password" required minLength={8} placeholder="Repeat new password *" autoComplete="new-password" className={input} />
          <button className="justify-self-start rounded-[4px] bg-navy px-5 py-2 font-semibold text-white hover:bg-blue">Change password</button>
          {msg && <p className="text-sm font-semibold text-blue">{msg}</p>}
          {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
        </form>
      </section>
      <section className="border border-rule bg-white p-5">
        <h2 className="!text-xl">Backup</h2>
        <p className="mt-2 text-sm text-steel">Downloads every submission, job opening and edited site content as one JSON file. Uploaded resume files are not included; download those from the Submissions tab.</p>
        <button className={`${btn} mt-4`} onClick={() => saveAs(token, '/backup', 'san-backup.json')}>Download backup</button>
      </section>
    </div>
  )
}

function Blogs({ token }: { token: string }) {
  const request = useCallback(<T,>(path: string, init?: RequestInit) => api<T>(token, path, init), [token])
  return <BlogAdmin request={request} />
}

function Projects({ token }: { token: string }) {
  const request = useCallback(<T,>(path: string, init?: RequestInit) => api<T>(token, path, init), [token])
  return <ProjectAdmin request={request} />
}

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem(KEY) ?? '')
  const [authed, setAuthed] = useState(false)
  const [tab, setTab] = useState<'overview' | 'submissions' | 'openings' | 'projects' | 'blogs' | 'content' | 'activity' | 'settings'>('overview')
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Admin / SAN Engineering Solutions'
    if (token) api(token, '/openings').then(() => setAuthed(true)).catch(() => sessionStorage.removeItem(KEY))
  }, [])  // eslint-disable-line

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: String(f.get('username') ?? '').trim(), password: String(f.get('password') ?? '') }),
      })
      const j = (await res.json().catch(() => ({}))) as { token?: string; error?: string }
      if (!res.ok || !j.token) throw new Error(j.error ?? 'Sign in failed')
      const t = j.token
      await api(t, '/openings')
      sessionStorage.setItem(KEY, t)
      setToken(t)
      setAuthed(true)
      setError('')
    } catch (err) {
      setError((err as Error).message)
    }
  }

  if (!authed) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-deep to-blue px-4 py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-amber/25 blur-3xl" />
        <div className="relative w-full max-w-sm rounded-[8px] border border-white/20 bg-white p-8 shadow-2xl">
          <img src="/san-logo.png" alt="SAN Engineering Solutions" className="mx-auto h-14 w-auto" />
          <h1 className="mt-5 text-center !text-2xl">Admin sign in</h1>
          <p className="mt-1 text-center text-sm text-steel">Manage submissions, jobs and site content</p>
          <form onSubmit={login} className="mt-6 grid gap-3">
            <input name="username" required placeholder="Username *" autoComplete="username" className={input} />
            <input name="password" type="password" required placeholder="Password *" autoComplete="current-password" className={input} />
            <button className="rounded-[4px] bg-amber px-5 py-2.5 font-bold text-white hover:bg-orange">Sign in</button>
            {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
          </form>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border-b-4 border-amber bg-gradient-to-r from-navy to-blue px-5 py-4">
        <h1 className="!text-3xl !text-white">Admin</h1>
        <div className="flex flex-wrap gap-2">
          {(['overview', 'submissions', 'openings', 'projects', 'blogs', 'content', 'activity', 'settings'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`${btn} ${tab === t ? '!bg-navy !text-white' : ''}`}>
              {t === 'overview' ? 'Overview' : t === 'submissions' ? 'Submissions' : t === 'openings' ? 'Job openings' : t === 'projects' ? 'Projects' : t === 'blogs' ? 'Blogs' : t === 'content' ? 'Site content' : t === 'activity' ? 'Activity' : 'Settings'}
            </button>
          ))}
          <button className={btn} onClick={() => { sessionStorage.removeItem(KEY); setToken(''); setAuthed(false) }}>Sign out</button>
        </div>
      </div>
      <div className="mt-8">{tab === 'projects' ? <Projects token={token} /> : tab === 'overview' ? <Overview token={token} /> : tab === 'submissions' ? <Submissions token={token} /> : tab === 'openings' ? <Openings token={token} /> : tab === 'blogs' ? <Blogs token={token} /> : tab === 'content' ? <SiteContent token={token} /> : tab === 'activity' ? <Activity token={token} /> : <Settings token={token} />}</div>
    </main>
  )
}
