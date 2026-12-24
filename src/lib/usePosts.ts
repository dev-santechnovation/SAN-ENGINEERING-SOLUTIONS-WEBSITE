import { useEffect, useState } from 'react'

export interface Post {
  _id: string
  slug: string
  title: string
  excerpt: string
  body?: string
  cover: string
  category: string
  author: string
  status: 'draft' | 'published'
  featured: boolean
  showOnHome: boolean
  publishedAt: string | null
}

export const postDate = (d: string | null) => (d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '')

/** GET a public blog endpoint. `data` is null while loading; `error` holds the message if it failed. */
export function useBlog<T>(path: string) {
  const [state, setState] = useState<{ path: string; data: T | null; error: string }>({ path, data: null, error: '' })
  useEffect(() => {
    let live = true
    fetch(`/api${path}`)
      .then(async (r) => {
        const json = (await r.json().catch(() => ({}))) as T & { error?: string }
        if (!r.ok) throw new Error(json.error ?? 'Blog is unavailable right now')
        if (live) setState({ path, data: json, error: '' })
      })
      .catch((e: Error) => live && setState({ path, data: null, error: e.message }))
    return () => { live = false }
  }, [path])
  // never show the previous article while the next one loads
  return state.path === path ? state : { path, data: null, error: '' }
}
