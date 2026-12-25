import { useCallback, useEffect, useState } from 'react'
import { Req } from '../FormField'

type Request = <T>(path: string, init?: RequestInit) => Promise<T>
interface Item {
  _id: string
  name: string
  industry: string
  summary: string
  done: string[]
  tools: string[]
  result: string
  image: string
  link: string
  status: 'draft' | 'published'
}
/** The form keeps lists as plain text: one point per line, tools separated by commas. */
type Draft = Omit<Item, '_id' | 'done' | 'tools' | 'status'> & { _id?: string; done: string; tools: string; status: Item['status'] }

const EMPTY: Draft = { name: '', industry: '', summary: '', done: '', tools: '', result: '', image: '', link: '', status: 'draft' }
const btn = 'rounded-[4px] border border-rule bg-white px-3 py-1.5 text-sm font-semibold text-navy hover:bg-pale disabled:opacity-40'
const primary = 'rounded-[4px] bg-navy px-5 py-2 font-semibold text-white hover:bg-blue disabled:opacity-50'
const input = 'w-full rounded-[4px] border border-rule bg-white px-3 py-2 text-sm'
const label = 'text-sm font-semibold text-ink'
const split = (text: string, by: RegExp) => text.split(by).map((t) => t.trim()).filter(Boolean)

/** /admin → Projects: add, edit and arrange what the Projects page shows. */
export function ProjectAdmin({ request }: { request: Request }) {
  const [items, setItems] = useState<Item[] | null>(null)
  const [draft, setDraft] = useState<Draft | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')

  const fail = (e: unknown) => { setMsg(''); setError((e as Error).message) }
  const load = useCallback(() => {
    request<{ projects: Item[] }>('/projects').then((j) => setItems(j.projects)).catch(fail)
  }, [request])
  useEffect(load, [load])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => d && { ...d, [k]: v })

  async function save(status: Item['status']) {
    if (!draft) return
    if (!draft.name.trim()) return setError('Add a project name first')
    setBusy(true)
    const { _id, name, industry, summary, done, tools, result, image, link } = draft
    try {
      await request(_id ? `/projects/${_id}` : '/projects', {
        method: _id ? 'PUT' : 'POST',
        body: JSON.stringify({ name, industry, summary, done: split(done, /\n/), tools: split(tools, /,/), result, image, link: link.trim(), status }),
      })
      setDraft(null)
      setError('')
      setMsg(status === 'published' ? 'Published. It is on the Projects page now.' : 'Saved as draft. Visitors cannot see it.')
      load()
    } catch (e) {
      fail(e)
    } finally {
      setBusy(false)
    }
  }

  const change = (p: Item, patch: Partial<Item>) => request(`/projects/${p._id}`, { method: 'PUT', body: JSON.stringify(patch) }).then(load).catch(fail)

  async function move(index: number, step: -1 | 1) {
    if (!items) return
    const next = [...items]
    ;[next[index], next[index + step]] = [next[index + step], next[index]]
    setItems(next)
    await request('/projects-order', { method: 'PUT', body: JSON.stringify({ ids: next.map((p) => p._id) }) }).catch(fail)
    load()
  }

  async function upload(file: File | undefined) {
    if (!file) return
    const dataUrl = await new Promise<string>((ok) => {
      const r = new FileReader()
      r.onload = () => ok(String(r.result))
      r.readAsDataURL(file)
    })
    setBusy(true)
    try {
      const j = await request<{ url: string }>('/media', { method: 'POST', body: JSON.stringify({ dataUrl }) })
      set('image', j.url)
      setError('')
    } catch (e) {
      fail(e)
    } finally {
      setBusy(false)
    }
  }

  if (draft) {
    return (
      <div className="grid gap-4 border border-rule bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="!text-xl">{draft._id ? 'Edit project' : 'New project'}</h2>
          <button className={btn} onClick={() => { setDraft(null); setError('') }}>Close</button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={label}>Project name<Req /><input required className={input} maxLength={160} value={draft.name} onChange={(e) => set('name', e.target.value)} /></label>
          <label className={label}>Industry<input className={input} maxLength={60} placeholder="e.g. Automotive" value={draft.industry} onChange={(e) => set('industry', e.target.value)} /></label>
        </div>
        <label className={label}>Short description (shown on the card)<textarea className={input} rows={2} maxLength={400} value={draft.summary} onChange={(e) => set('summary', e.target.value)} /></label>
        <label className={label}>What we did (one point per line)<textarea className={input} rows={6} maxLength={4000} value={draft.done} onChange={(e) => set('done', e.target.value)} /></label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={label}>Tools (separate with commas)<input className={input} maxLength={400} placeholder="CATIA, NX, ANSYS" value={draft.tools} onChange={(e) => set('tools', e.target.value)} /></label>
          <label className={label}>Website link (optional)<input className={input} maxLength={300} placeholder="https://" value={draft.link} onChange={(e) => set('link', e.target.value)} /></label>
        </div>
        <label className={label}>Result (optional)<input className={input} maxLength={400} value={draft.result} onChange={(e) => set('result', e.target.value)} /></label>
        <div>
          <p className={label}>Picture</p>
          {draft.image && <img src={draft.image} alt="" className="mt-2 h-40 rounded border border-rule object-cover" />}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <label className={`${btn} cursor-pointer`}>
              {draft.image ? 'Change picture' : 'Upload picture'}
              <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => { void upload(e.target.files?.[0]); e.target.value = '' }} />
            </label>
            {draft.image && <button className={btn} onClick={() => set('image', '')}>Remove</button>}
            <span className="text-xs text-steel">PNG, JPG or WebP, up to 3 MB. Use only pictures you have permission to show.</span>
          </div>
        </div>
        {error && <p className="font-semibold text-red-700">{error}</p>}
        <div className="flex flex-wrap gap-2">
          <button className={primary} disabled={busy} onClick={() => save('published')}>{draft.status === 'published' ? 'Save changes' : 'Publish'}</button>
          <button className={btn} disabled={busy} onClick={() => save('draft')}>{draft.status === 'published' ? 'Unpublish (keep as draft)' : 'Save draft'}</button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-steel">The order here is the order on the Projects page. Use ↑ and ↓ to move a project.</p>
        <button className={primary} onClick={() => { setDraft(EMPTY); setMsg(''); setError('') }}>New project</button>
      </div>
      {msg && <p className="mt-3 text-sm font-semibold text-blue">{msg}</p>}
      {error && <p className="mt-3 font-semibold text-red-700">{error}</p>}
      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {(items ?? []).map((p, i) => (
          <li key={p._id} className="flex flex-wrap items-center gap-3 py-3">
            <div className="flex gap-1">
              <button className={btn} aria-label={`Move ${p.name} up`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button className={btn} aria-label={`Move ${p.name} down`} disabled={i === items!.length - 1} onClick={() => move(i, 1)}>↓</button>
            </div>
            {p.image ? <img src={p.image} alt="" className="h-14 w-24 rounded object-cover" /> : <span className="grid h-14 w-24 place-items-center rounded bg-pale text-xs text-steel">No picture</span>}
            <div className="min-w-52 flex-1">
              <p className="font-bold text-ink">{p.name}</p>
              <p className="text-xs text-steel">{[p.status === 'published' ? 'Published' : 'Draft', p.industry].filter(Boolean).join(' · ')}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className={btn} onClick={() => { setDraft({ ...EMPTY, ...p, done: p.done.join('\n'), tools: p.tools.join(', ') }); setMsg(''); setError('') }}>Edit</button>
              <button className={btn} onClick={() => change(p, { status: p.status === 'published' ? 'draft' : 'published' })}>{p.status === 'published' ? 'Unpublish' : 'Publish'}</button>
              <button className={btn} onClick={() => confirm(`Delete "${p.name}" permanently?`) && request(`/projects/${p._id}`, { method: 'DELETE' }).then(load).catch(fail)}>Delete</button>
            </div>
          </li>
        ))}
        {!items && !error && <li className="py-6 text-steel">Loading…</li>}
        {items?.length === 0 && <li className="py-6 text-steel">No projects yet. Press "New project" to add the first one.</li>}
      </ul>
    </div>
  )
}
