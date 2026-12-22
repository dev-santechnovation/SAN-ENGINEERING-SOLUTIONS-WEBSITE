// Pulls SAN's live jobs from Career Connect AI's public pages:
//   1. sitemap.xml lists the public job slugs
//   2. GET /job-details/<slug> returns each job (public, the same call their own job page makes)
// Full details are shown on our own careers page, and applications go through our own form. Cached in memory; stale data is served if the source is down. Only the client company name is passed on (shown so candidates know who they would work for); client logos and poster data are never passed on. Roles posted by SAN itself carry no client.
import { env } from '../config/env.ts'

const TTL = env.career.ttlMs

export interface FeedOpening {
  _id: string
  title: string
  field: string
  location: string
  experience: string
  employmentType: string
  description: string
  client: string
  skills: string[]
  requirements: string[]
  deadline: string
  openings: number
  source: 'careerconnectai'
}

const industryField: Record<string, string> = {
  it_software: 'IT and networking',
  automotive: 'Automotive',
  aerospace: 'Aerospace',
  oil_gas: 'Oil and gas',
  construction: 'Civil and construction',
  manufacturing: 'Industrial and manufacturing',
}

// Pick the application field from the job text first (industry is too coarse), then the industry.
const fieldRules: [RegExp, string][] = [
  [/catia|creo|solid ?works|\bbiw\b|chassis|brake|exterior|interior|seating|ansa|simpack|automotive|vehicle/i, 'Automotive'],
  [/aero|aircraft|avionics/i, 'Aerospace'],
  [/pcb|power electronics|instrumentation|embedded|firmware|vlsi|allegro|electrical/i, 'Electrical and embedded'],
  [/tekla|civil|structural|construction|revit/i, 'Civil and construction'],
  [/oil|gas|permit writer|refinery/i, 'Oil and gas'],
]
const pickField = (job: any) => {
  const text = `${job.title} ${(job.skills ?? []).join(' ')}`
  return fieldRules.find(([re]) => re.test(text))?.[1] ?? industryField[String(job.industry)] ?? ''
}
const types: Record<string, string> = { ft: 'Full time', pt: 'Part time', c2h: 'Contract to hire', contract_to_hire: 'Contract to hire' }

const title = (s: string) => s.replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).trim()
const plain = (html: unknown) =>
  String(html ?? '')
    .replace(/<\/(p|div|li|h\d)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim()
    .slice(0, 6000)

async function getJson(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000), headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.json() as Promise<any>
}

function map(job: any): FeedOpening | null {
  const slug = String(job?.slug ?? job?._id ?? job?.id ?? '')
  if (!slug || !/^[A-Za-z0-9_-]+$/.test(slug) || !job.title) return null
  if (job.status && !['live', 'published', 'open', 'active'].includes(String(job.status).toLowerCase())) return null
  if (job.deadline && new Date(job.deadline).getTime() < Date.now()) return null
  const e = job.experience
  const rawClient = String(job.client ?? '').trim().slice(0, 80)
  const client = /^san\b/i.test(rawClient) ? '' : rawClient
  const city = job.location?.city ? title(String(job.location.city)) : ''
  const mode = job.location?.type && job.location.type !== 'onsite' ? title(String(job.location.type)) : ''
  return {
    _id: slug,
    title: String(job.title).trim(),
    field: pickField(job),
    location: [city, mode].filter(Boolean).join(' · '),
    experience: e && (e.min || e.max) ? `${e.min ?? 0}-${e.max ?? ''} Years`.replace('-Years', '+ Years') : '',
    employmentType: job.employmentType ? (types[String(job.employmentType).toLowerCase()] ?? title(String(job.employmentType))) : '',
    client,
    description: plain(job.description),
    skills: (Array.isArray(job.skills) ? job.skills : []).map((s: unknown) => String(s).trim()).filter(Boolean).slice(0, 30),
    requirements: (Array.isArray(job.requirements) ? job.requirements : []).filter((s: unknown) => typeof s === 'string').map((s: string) => plain(s)).filter(Boolean).slice(0, 30),
    deadline: job.deadline ? new Date(job.deadline).toISOString() : '',
    openings: Number(job.openingsCount) || 1,
    source: 'careerconnectai',
  }
}

// Optional: SAN's own ATS API (recruiter account). Needs ATS_API_URL (the jobs list endpoint) and ATS_API_KEY.
//   ATS_AUTH_HEADER (default Authorization), ATS_AUTH_SCHEME (default Bearer; set to "none" to send the raw key),
//   ATS_JOBS_PATH (where the array sits in the JSON, e.g. data.jobs; auto-detected when omitted).
// The key stays on the server and is never sent to the browser.
// The ATS access token lives about a minute, so the server renews it from the refresh-token cookie:
//   ATS_REFRESH_URL (the endpoint the ATS web app calls to renew), ATS_REFRESH_TOKEN (value of the refresh-token cookie),
//   ATS_REFRESH_METHOD (default POST), ATS_ACCESS_PATH (where the new token is in the JSON; tries accessToken/token by default).
// If the ATS rotates the refresh token (Set-Cookie), the newest one is kept in memory.
let refreshToken = ''
let access: { token: string; until: number } | null = null

async function getAtsAccessToken(): Promise<string> {
  const url = env.ats.refreshUrl
  if (!url) return env.ats.key ?? ''
  if (access && access.until > Date.now()) return access.token
  refreshToken ||= env.ats.refreshToken ?? ''
  if (!refreshToken) return ''
  const res = await fetch(url, {
    method: env.ats.refreshMethod,
    signal: AbortSignal.timeout(15_000),
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', Cookie: `refresh-token=${refreshToken}` },
  })
  if (!res.ok) throw new Error(`ATS refresh ${res.status} (refresh token expired? sign in again and update ATS_REFRESH_TOKEN)`)
  const rotated = /refresh-token=([^;]+)/.exec((res.headers.getSetCookie?.() ?? []).join('; '))?.[1]
  if (rotated) refreshToken = rotated
  const body: any = await res.json()
  const path = env.ats.accessPath
  const token = String((path ? path.split('.').reduce((o: any, k) => o?.[k], body) : (body?.accessToken ?? body?.token ?? body?.data?.accessToken ?? body?.data?.token)) ?? '')
  if (!token) throw new Error('ATS refresh response has no access token (set ATS_ACCESS_PATH)')
  access = { token, until: Date.now() + 45_000 }
  return token
}

async function fetchAts(): Promise<FeedOpening[]> {
  const base = env.ats.url
  if (!base || !(env.ats.key || env.ats.refreshUrl)) return []
  const key = await getAtsAccessToken()
  if (!key) return []
  const scheme = env.ats.authScheme
  const headers = {
    Accept: 'application/json',
    [env.ats.authHeader]: scheme.toLowerCase() === 'none' ? key : `${scheme} ${key}`,
  }
  const url = new URL(base)
  const paged = url.searchParams.has('page')
  const limit = Number(url.searchParams.get('limit')) || 0
  const out: FeedOpening[] = []
  for (let page = Number(url.searchParams.get('page')) || 1, n = 0; n < 30; page++, n++) {
    if (paged) url.searchParams.set('page', String(page))
    const res = await fetch(url, { signal: AbortSignal.timeout(15_000), headers })
    if (!res.ok) throw new Error(`ATS ${res.status}`)
    const body: any = await res.json()
    if (body?.success === false) throw new Error(`ATS: ${String(body.message ?? 'request failed').slice(0, 80)}`)
    const path = env.ats.jobsPath
    let list: unknown = path ? path.split('.').reduce((o: any, k) => o?.[k], body) : body
    if (!Array.isArray(list)) list = body?.jobs ?? body?.data?.jobs ?? body?.data ?? body?.results ?? body?.items
    if (!Array.isArray(list)) throw new Error('ATS response has no jobs array (set ATS_JOBS_PATH)')
    out.push(...(list as any[]).map(map).filter((j): j is FeedOpening => j !== null))
    if (!paged || list.length === 0 || (limit && list.length < limit)) break
  }
  return out
}

let cache: { at: number; jobs: FeedOpening[] } | null = null
let inflight: Promise<FeedOpening[]> | null = null

async function refresh(): Promise<FeedOpening[]> {
  const xml = await fetch(`${env.career.site}/sitemap.xml`, { signal: AbortSignal.timeout(10_000) }).then((r) => {
    if (!r.ok) throw new Error(`sitemap ${r.status}`)
    return r.text()
  })
  const slugs = [...xml.matchAll(/<loc>[^<]*\/jobs\/([a-z0-9-]+)<\/loc>/g)].map((m) => m[1]).slice(0, 100)
  const jobs: FeedOpening[] = []
  for (let i = 0; i < slugs.length; i += 5) {
    const batch = await Promise.allSettled(slugs.slice(i, i + 5).map((s) => getJson(`${env.career.api}/job-details/${s}`)))
    for (const r of batch) {
      if (r.status === 'fulfilled' && r.value?.success) {
        const m = map(r.value.job)
        if (m) jobs.push(m)
      }
    }
  }
  return jobs
}

export const feedStatus = { at: 0, count: 0, atsConfigured: env.ats.configured, atsOk: null as boolean | null, atsError: '', publicError: '' }

async function refreshAll(): Promise<FeedOpening[]> {
  const [ats, pub] = await Promise.allSettled([fetchAts(), refresh()])
  feedStatus.atsOk = feedStatus.atsConfigured ? ats.status === 'fulfilled' : null
  feedStatus.atsError = ats.status === 'rejected' ? String(ats.reason instanceof Error ? ats.reason.message : ats.reason).slice(0, 160) : ''
  feedStatus.publicError = pub.status === 'rejected' ? String(pub.reason instanceof Error ? pub.reason.message : pub.reason).slice(0, 160) : ''
  if (ats.status === 'rejected') console.error('ATS feed failed:', ats.reason instanceof Error ? ats.reason.message : ats.reason)
  if (pub.status === 'rejected' && ats.status === 'rejected') throw pub.reason
  const own = ats.status === 'fulfilled' ? ats.value : []
  const seen = new Set(own.map((j) => `${j.title}|${j.client}`.toLowerCase()))
  const extra = pub.status === 'fulfilled' ? pub.value.filter((j) => !seen.has(`${j.title}|${j.client}`.toLowerCase())) : []
  const all = [...own, ...extra]
  feedStatus.at = Date.now()
  feedStatus.count = all.length
  return all
}

export async function getFeedOpenings(): Promise<FeedOpening[]> {
  if (!env.career.enabled) return []
  if (cache && Date.now() - cache.at < TTL) return cache.jobs
  inflight ??= refreshAll()
    .then((jobs) => {
      cache = { at: Date.now(), jobs }
      return jobs
    })
    .catch((err) => {
      console.error('Career feed failed:', err instanceof Error ? err.message : err)
      if (cache) cache.at = Date.now() - TTL + 60_000 // keep stale data, retry in a minute
      return cache?.jobs ?? []
    })
    .finally(() => {
      inflight = null
    })
  return inflight
}
