import { useCallback, useEffect, useRef, useState } from 'react'
import { BlogBody } from '../ui/BlogBody'
import { postDate, type Post } from '../../lib/usePosts'
import { Req } from '../FormField'

type Request = <T>(path: string, init?: RequestInit) => Promise<T>
type Draft = Omit<Post, '_id' | 'publishedAt' | 'body'> & { _id?: string; body: string }

const EMPTY: Draft = { slug: '', title: '', excerpt: '', body: '', cover: '', category: '', author: '', status: 'draft', featured: false, showOnHome: false }
const btn = 'rounded-[4px] border border-rule bg-white px-3 py-1.5 text-sm font-semibold text-navy hover:bg-pale disabled:opacity-40'
const primary = 'rounded-[4px] bg-navy px-5 py-2 font-semibold text-white hover:bg-blue disabled:opacity-50'
const input = 'w-full rounded-[4px] border border-rule bg-white px-3 py-2 text-sm'

/** /admin → Blogs: write, publish and arrange blog posts. */
export function BlogAdmin({ request }: { request: Request }) {
  const [posts, setPosts] = useState<Post[] | null>(null)
  const [draft, setDraft] = useState<Draft | null>(null)
  const [preview, setPreview] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')
  const [enabled, setEnabled] = useState<boolean | null>(null)
  const opened = useRef('')
  const area = useRef<HTMLTextAreaElement>(null)

  const fail = (e: unknown) => { setMsg(''); setError((e as Error).message) }
  const load = useCallback(() => {
    request<{ posts: Post[] }>('/posts').then((j) => setPosts(j.posts)).catch(fail)
  }, [request])
  useEffect(load, [load])

  useEffect(() => {
    request<{ content: { blog?: { enabled: boolean } } }>('/content').then((j) => setEnabled(j.content.blog?.enabled === true)).catch(fail)
  }, [request])

  const toggle = (on: boolean) => {
    setEnabled(on) // move the switch at once; put it back if saving fails
    request('/content/blog', { method: 'PUT', body: JSON.stringify({ value: { enabled: on } }) })
      .then(() => { setError(''); setMsg(on ? 'Blogs is now on the website. Refresh the site to see it in the header.' : 'Blogs is now hidden from the website.') })
      .catch((e) => { setEnabled(!on); fail(e) })
  }

  const open = (d: Draft) => { opened.current = JSON.stringify(d); setDraft(d); setPreview(false); setError(''); setMsg('') }
  const close = () => {
    if (JSON.stringify(draft) !== opened.current && !confirm('Discard your unsaved changes?')) return
    setDraft(null)
    setError('')
  }
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => d && { ...d, [k]: v })

  async function save(status: Post['status']) {
    if (!draft) return
    if (!draft.title.trim()) return setError('Add a title first')
    setBusy(true)
    const { _id, slug, title, excerpt, body, cover, category, author, featured, showOnHome } = draft
    try {
      await request(_id ? `/posts/${_id}` : '/posts', {
        method: _id ? 'PUT' : 'POST',
        body: JSON.stringify({ slug, title, excerpt, body, cover, category, author, featured, showOnHome, status }),
      })
      setDraft(null)
      setError('')
      setMsg(status !== 'published' ? 'Saved as draft. Visitors cannot see it.' : enabled ? 'Published. It is live on the site now.' : 'Published, but Blogs is switched off. Turn it on above to show it.')
      load()
    } catch (e) {
      fail(e)
    } finally {
      setBusy(false)
    }
  }

  const change = (p: Post, patch: Partial<Post>) => request(`/posts/${p._id}`, { method: 'PUT', body: JSON.stringify(patch) }).then(load).catch(fail)

  async function move(index: number, step: -1 | 1) {
    if (!posts) return
    const next = [...posts]
    ;[next[index], next[index + step]] = [next[index + step], next[index]]
    setPosts(next)
    await request('/posts-order', { method: 'PUT', body: JSON.stringify({ ids: next.map((p) => p._id) }) }).catch(fail)
    load()
  }

  /** Puts a block into the article at the cursor. */
  const insert = (block: string) => {
    const el = area.current
    const at = el?.selectionStart ?? draft?.body.length ?? 0
    setDraft((d) => d && { ...d, body: `${d.body.slice(0, at).trimEnd()}\n\n${block}\n\n${d.body.slice(at).trimStart()}`.trimStart() })
    el?.focus()
  }

  async function upload(file: File | undefined, done: (url: string) => void) {
    if (!file) return
    const dataUrl = await new Promise<string>((ok) => {
      const r = new FileReader()
      r.onload = () => ok(String(r.result))
      r.readAsDataURL(file)
    })
    setBusy(true)
    try {
      const j = await request<{ url: string }>('/media', { method: 'POST', body: JSON.stringify({ dataUrl }) })
      done(j.url)
      setError('')
    } catch (e) {
      fail(e)
    } finally {
      setBusy(false)
    }
  }

  const filePick = (label: string, done: (url: string) => void) => (
    <label className={`${btn} cursor-pointer`}>
      {label}
      <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => { void upload(e.target.files?.[0], done); e.target.value = '' }} />
    </label>
  )

  if (draft) {
    return (
      <div className="grid gap-4 border border-rule bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="!text-xl">{draft._id ? 'Edit blog' : 'New blog'}</h2>
          <div className="flex gap-2">
            <button className={btn} onClick={() => setPreview(!preview)}>{preview ? 'Back to editing' : 'Preview'}</button>
            <button className={btn} onClick={close}>Close</button>
          </div>
        </div>

        {preview ? (
          <div className="mx-auto w-full max-w-3xl">
            <p className="text-center text-sm font-bold text-blue">{[draft.category, draft.author && `By ${draft.author}`].filter(Boolean).join(' · ')}</p>
            <h1 className="mt-2 text-center !text-3xl">{draft.title || 'Untitled'}</h1>
            {draft.excerpt && <p className="mt-3 text-center text-steel">{draft.excerpt}</p>}
            {draft.cover && <img src={draft.cover} alt="" className="mt-6 w-full rounded-[10px]" />}
            <div className="mt-6"><BlogBody text={draft.body} /></div>
          </div>
        ) : (
          <>
            <label className="text-sm font-semibold text-ink">Title<Req /><input required className={input} maxLength={160} value={draft.title} onChange={(e) => set('title', e.target.value)} /></label>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="text-sm font-semibold text-ink">Category<input className={input} maxLength={40} placeholder="e.g. Engineering" value={draft.category} onChange={(e) => set('category', e.target.value)} /></label>
              <label className="text-sm font-semibold text-ink">Author<input className={input} maxLength={80} value={draft.author} onChange={(e) => set('author', e.target.value)} /></label>
              <label className="text-sm font-semibold text-ink">Link name (optional)<input className={input} maxLength={80} placeholder="made from the title" value={draft.slug} onChange={(e) => set('slug', e.target.value)} /></label>
            </div>
            <label className="text-sm font-semibold text-ink">Short summary (shown on the blog card)<textarea className={input} rows={2} maxLength={300} value={draft.excerpt} onChange={(e) => set('excerpt', e.target.value)} /></label>
            <div>
              <p className="text-sm font-semibold text-ink">Cover picture</p>
              {draft.cover && <img src={draft.cover} alt="" className="mt-2 h-40 rounded border border-rule object-cover" />}
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {filePick(draft.cover ? 'Change picture' : 'Upload picture', (url) => set('cover', url))}
                {draft.cover && <button className={btn} onClick={() => set('cover', '')}>Remove</button>}
                <span className="text-xs text-steel">PNG, JPG or WebP, up to 3 MB. Wide pictures look best.</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Article</p>
              <div className="my-2 flex flex-wrap gap-2">
                <button className={btn} onClick={() => insert('## Heading')}>Add heading</button>
                <button className={btn} onClick={() => insert('- First point\n- Second point')}>Add list</button>
                {filePick('Add picture', (url) => insert(`![picture](${url})`))}
              </div>
              <textarea ref={area} className={input} rows={16} maxLength={40000} placeholder="Write here. Leave an empty line between paragraphs." value={draft.body} onChange={(e) => set('body', e.target.value)} />
            </div>
            <fieldset className="flex flex-wrap gap-5 rounded border border-rule p-3 text-sm">
              <legend className="px-1 font-semibold text-ink">Placement</legend>
              <label className="flex items-center gap-2"><input type="checkbox" checked={draft.featured} onChange={(e) => set('featured', e.target.checked)} /> Big card at the top of the Blogs page</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={draft.showOnHome} onChange={(e) => set('showOnHome', e.target.checked)} /> Show on the Home page (first 3)</label>
            </fieldset>
          </>
        )}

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
      <label className={`mb-5 flex cursor-pointer flex-wrap items-center gap-3 rounded-[8px] border p-4 ${enabled ? 'border-blue bg-pale' : 'border-rule bg-white'}`}>
        <input type="checkbox" role="switch" className="h-5 w-5" checked={enabled === true} disabled={enabled === null} onChange={(e) => toggle(e.target.checked)} />
        <span className="font-bold text-ink">Show Blogs on the website</span>
        <span className="text-sm text-steel">{enabled ? 'On: visitors see Blogs in the header and can read published posts.' : 'Off: no Blogs menu, page or Home section. Your posts are kept here.'}</span>
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-steel">The order here is the order on the site. Use ↑ and ↓ to move a post.</p>
        <button className={primary} onClick={() => open(EMPTY)}>New blog</button>
      </div>
      {msg && <p className="mt-3 text-sm font-semibold text-blue">{msg}</p>}
      {error && <p className="mt-3 font-semibold text-red-700">{error}</p>}
      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {(posts ?? []).map((p, i) => (
          <li key={p._id} className="flex flex-wrap items-center gap-3 py-3">
            <div className="flex gap-1">
              <button className={btn} aria-label={`Move ${p.title} up`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button className={btn} aria-label={`Move ${p.title} down`} disabled={i === posts!.length - 1} onClick={() => move(i, 1)}>↓</button>
            </div>
            {p.cover ? <img src={p.cover} alt="" className="h-14 w-24 rounded object-cover" /> : <span className="grid h-14 w-24 place-items-center rounded bg-pale text-xs text-steel">No picture</span>}
            <div className="min-w-52 flex-1">
              <p className="font-bold text-ink">{p.title}</p>
              <p className="text-xs text-steel">
                {[p.status === 'published' ? `Published ${postDate(p.publishedAt)}` : 'Draft', p.category, p.featured && 'Top card', p.showOnHome && 'On Home'].filter(Boolean).join(' · ')}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {enabled && p.status === 'published' && <a className={btn} href={`/blogs/${p.slug}`} target="_blank" rel="noreferrer">View</a>}
              <button className={btn} onClick={() => open({ ...EMPTY, ...p, body: p.body ?? '' })}>Edit</button>
              <button className={btn} onClick={() => change(p, { status: p.status === 'published' ? 'draft' : 'published' })}>{p.status === 'published' ? 'Unpublish' : 'Publish'}</button>
              <button className={btn} onClick={() => confirm(`Delete "${p.title}" permanently?`) && request(`/posts/${p._id}`, { method: 'DELETE' }).then(load).catch(fail)}>Delete</button>
            </div>
          </li>
        ))}
        {!posts && !error && <li className="py-6 text-steel">Loading…</li>}
        {posts?.length === 0 && <li className="py-6 text-steel">No blogs yet. Press "New blog" to write the first one.</li>}
      </ul>
    </div>
  )
}
