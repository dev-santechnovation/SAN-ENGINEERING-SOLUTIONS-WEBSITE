import type { Request } from 'express'
import { Submission, kinds, statuses } from '../models/Submission.ts'
import { escapeRegex } from '../utils/crypto.ts'

const DATE = /^\d{4}-\d{2}-\d{2}$/

/** Build the Mongo filter from the admin's search box, dropdowns and date range. */
export function submissionFilter(q: Request['query']) {
  const filter: Record<string, unknown> = {}
  const kind = String(q.kind ?? '')
  const status = String(q.status ?? '')
  if ((kinds as readonly string[]).includes(kind)) filter.kind = kind
  if ((statuses as readonly string[]).includes(status)) filter.status = status
  const text = String(q.q ?? '').trim().slice(0, 80)
  if (text) {
    const re = new RegExp(escapeRegex(text), 'i')
    filter.$or = [{ name: re }, { email: re }, { phone: re }, { owner: re }, { notes: re }]
  }
  const range: Record<string, Date> = {}
  if (DATE.test(String(q.from ?? ''))) range.$gte = new Date(`${q.from}T00:00:00`)
  if (DATE.test(String(q.to ?? ''))) range.$lte = new Date(`${q.to}T23:59:59.999`)
  if (Object.keys(range).length) filter.createdAt = range
  return filter
}

export async function listSubmissions(q: Request['query'], limit = 25) {
  const page = Math.max(1, Number(q.page) || 1)
  const filter = submissionFilter(q)
  const [items, total] = await Promise.all([
    Submission.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Submission.countDocuments(filter),
  ])
  return { items, total, page, pages: Math.ceil(total / limit) }
}

/** CSV (Excel-friendly) of the filtered submissions. */
export async function submissionsCsv(q: Request['query']) {
  const items = await Submission.find(submissionFilter(q)).sort({ createdAt: -1 }).limit(5000).lean()
  const keys = [...new Set(items.flatMap((i) => Object.keys((i.fields ?? {}) as object)))]
  const cell = (v: unknown) => {
    let t = String(v ?? '').replace(/\r?\n/g, ' ')
    if (/^[=+\-@]/.test(t)) t = `'${t}` // stops spreadsheet formula injection
    return `"${t.replace(/"/g, '""')}"`
  }
  const head = ['Date', 'Type', 'Status', 'Owner', 'Name', 'Email', 'Phone', 'Emailed', 'Notes', ...keys]
  const rows = items.map((i) => [
    new Date(i.createdAt as Date).toISOString(), i.kind, i.status, i.owner, i.name, i.email, i.phone, i.mailed ? 'yes' : 'no', i.notes,
    ...keys.map((k) => (i.fields as Record<string, unknown>)?.[k]),
  ])
  return { count: items.length, csv: '\ufeff' + [head, ...rows].map((r) => r.map(cell).join(',')).join('\r\n') }
}
