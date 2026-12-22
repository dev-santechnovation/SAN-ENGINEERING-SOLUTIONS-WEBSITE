import mongoose from 'mongoose'
import type { Request, Response } from 'express'
import { Submission } from '../../models/Submission.ts'
import { HttpError } from '../../utils/httpError.ts'
import { listSubmissions, submissionsCsv } from '../../services/submissions.service.ts'
import { sendReply } from '../../services/forms.service.ts'
import { transporter, oneLine } from '../../services/mail.service.ts'
import { auditFrom } from '../../services/audit.service.ts'

const idOf = (req: Request) => {
  const id = String(req.params.id)
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'Invalid id')
  return id
}

export const list = async (req: Request, res: Response) => {
  res.json({ ok: true, ...(await listSubmissions(req.query)) })
}

export const exportCsv = async (req: Request, res: Response) => {
  const { count, csv } = await submissionsCsv(req.query)
  auditFrom(res, 'Exported submissions', `${count} rows`)
  res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="san-submissions.csv"' })
  res.send(csv)
}

export const update = async (req: Request, res: Response) => {
  const doc = await Submission.findByIdAndUpdate(idOf(req), req.body, { returnDocument: 'after' }).lean()
  if (!doc) throw new HttpError(404, 'Not found')
  auditFrom(res, 'Updated submission', `${doc.name}: ${Object.keys(req.body).join(', ')}`)
  res.json({ ok: true, item: doc })
}

export const remove = async (req: Request, res: Response) => {
  const doc = await Submission.findByIdAndDelete(idOf(req))
  if (!doc) throw new HttpError(404, 'Not found')
  auditFrom(res, 'Deleted submission', `${doc.name} (${doc.kind})`)
  res.json({ ok: true })
}

export const download = async (req: Request, res: Response) => {
  const doc = await Submission.findById(idOf(req)).select('+file').lean()
  if (!doc?.file?.data) throw new HttpError(404, 'File not found')
  const name = String(doc.file.filename ?? 'attachment').replace(/[^\w.\- ]/g, '_')
  res.set({
    'Content-Type': 'application/octet-stream', // never let the browser render an uploaded file
    'Content-Disposition': `attachment; filename="${name}"`,
    'X-Content-Type-Options': 'nosniff',
  })
  res.send(Buffer.from(doc.file.data.buffer))
}

export const reply = async (req: Request, res: Response) => {
  if (!transporter) throw new HttpError(503, 'Email is not configured on the server')
  const sub = await Submission.findById(idOf(req))
  if (!sub) throw new HttpError(404, 'Not found')
  const { subject, body } = req.body as { subject: string; body: string }
  try {
    await sendReply(sub.email, subject, body)
  } catch (err) {
    console.error('reply failed:', err instanceof Error ? err.message : err)
    throw new HttpError(502, 'The email could not be sent. Try again.')
  }
  sub.replies.push({ at: new Date(), by: String(res.locals.user), subject: oneLine(subject), body })
  if (sub.status === 'new') sub.status = 'in-progress'
  await sub.save()
  auditFrom(res, 'Replied to submission', sub.name)
  res.json({ ok: true })
}
