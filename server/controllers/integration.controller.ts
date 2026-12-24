import type { Request, Response } from 'express'
import { Submission } from '../models/Submission.ts'
import { Opening } from '../models/Opening.ts'
import { HttpError } from '../utils/httpError.ts'
import { auditFrom } from '../services/audit.service.ts'
import { download } from './admin/submissions.controller.ts'

const PAGE = 100

/** Job applications from the website, oldest first. Pass the returned `next` as `since` to get only newer ones. */
export const applications = async (req: Request, res: Response) => {
  const since = new Date(String(req.query.since ?? 0))
  if (Number.isNaN(since.getTime())) throw new HttpError(400, 'since must be an ISO date')
  const docs = await Submission.find({ kind: 'resume', createdAt: { $gt: since } }).sort({ createdAt: 1 }).limit(PAGE).lean()
  res.set('Cache-Control', 'no-store')
  res.json({
    ok: true,
    applications: docs.map((d) => ({
      id: String(d._id),
      receivedAt: d.createdAt,
      name: d.name,
      email: d.email,
      phone: d.phone ?? '',
      details: d.fields ?? {},
      hasResume: d.hasFile,
    })),
    next: docs.at(-1)?.createdAt ?? req.query.since ?? null,
    more: docs.length === PAGE,
  })
}

/** Resume file of one application. Other kinds of form uploads are not available through this key. */
export const resume = async (req: Request, res: Response) => {
  const id = String(req.params.id)
  if (!/^[a-f0-9]{24}$/i.test(id) || !(await Submission.exists({ _id: id, kind: 'resume' }))) throw new HttpError(404, 'Not found')
  await download(req, res)
}

/** Create a job, or update the one with the same externalId. */
export const saveJob = async (req: Request, res: Response) => {
  const { externalId, closesAt, ...rest } = req.body
  const patch: Record<string, unknown> = { ...rest }
  if (closesAt !== undefined) patch.closesAt = closesAt ? new Date(`${closesAt}T23:59:59`) : null
  const doc = await Opening.findOneAndUpdate({ externalId }, patch, { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }).lean()
  auditFrom(res, 'Saved opening from integration', String(doc?.title))
  res.json({ ok: true, id: externalId })
}

export const removeJob = async (req: Request, res: Response) => {
  const doc = await Opening.findOneAndDelete({ externalId: String(req.params.externalId) })
  if (!doc) throw new HttpError(404, 'Not found')
  auditFrom(res, 'Deleted opening from integration', String(doc.title))
  res.json({ ok: true })
}
