import { useEffect, useState } from 'react'

export interface Opening {
  _id: string
  title: string
  field: string
  location?: string
  /** Client company the role is for. Empty for SAN's own roles. */
  client?: string
  experience?: string
  employmentType?: string
  description?: string
  skills?: string[]
  requirements?: string[]
  deadline?: string
  openings?: number
}

/**
 * Loads active job openings from the API. Retries a few times if the API is starting or briefly down,
 * and reports `error` so the page can say so instead of looking empty.
 */
export function useOpenings() {
  const [openings, setOpenings] = useState<Opening[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const ctl = new AbortController()
    let timer: ReturnType<typeof setTimeout> | undefined
    setLoading(true)
    setError(false)

    const load = (n: number) => {
      fetch('/api/openings', { signal: ctl.signal, cache: 'no-cache' })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((j: { openings?: Opening[] }) => {
          setOpenings(j?.openings ?? [])
          setLoading(false)
        })
        .catch((e: unknown) => {
          if (ctl.signal.aborted || (e instanceof DOMException && e.name === 'AbortError')) return
          if (n < 3) timer = setTimeout(() => load(n + 1), 1500 * (n + 1))
          else {
            setError(true)
            setLoading(false)
          }
        })
    }
    load(0)
    return () => {
      ctl.abort()
      if (timer) clearTimeout(timer)
    }
  }, [attempt])

  return { openings, loading, error, reload: () => setAttempt((a) => a + 1) }
}
