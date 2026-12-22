import type { Request, Response } from 'express'
import { Content } from '../../models/Content.ts'
import { Media } from '../../models/Media.ts'
import { HttpError } from '../../utils/httpError.ts'
import { contentSchemas, type ContentKey } from '../../validators/admin.validators.ts'
import { auditFrom } from '../../services/audit.service.ts'

export const getAll = async (_req: Request, res: Response) => {
  const docs = await Content.find().lean()
  res.json({ ok: true, content: Object.fromEntries(docs.map((d) => [d.key, d.value])) })
}

export const put = async (req: Request, res: Response) => {
  const key = String(req.params.key) as ContentKey
  const schema = contentSchemas[key]
  if (!schema) throw new HttpError(404, 'Unknown content key')
  const parsed = schema.safeParse(req.body?.value)
  if (!parsed.success) throw new HttpError(400, parsed.error.issues[0]?.message ?? 'Invalid data')
  await Content.findOneAndUpdate({ key }, { value: parsed.data }, { upsert: true })
  auditFrom(res, 'Edited site content', key)
  res.json({ ok: true })
}

/** Back to the built-in text. */
export const reset = async (req: Request, res: Response) => {
  await Content.deleteOne({ key: String(req.params.key) })
  auditFrom(res, 'Reset site content', String(req.params.key))
  res.json({ ok: true })
}

/** Image upload: JSON { dataUrl: "data:image/...;base64,..." }, max 3 MB. */
export const uploadImage = async (req: Request, res: Response) => {
  const m = /^data:(image\/(?:png|jpe?g|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String((req.body as { dataUrl?: unknown })?.dataUrl ?? ''))
  if (!m) throw new HttpError(400, 'Use a PNG, JPG or WebP image')
  const data = Buffer.from(m[2], 'base64')
  if (data.length > 3 * 1024 * 1024) throw new HttpError(413, 'Image is over 3 MB')
  const doc = await Media.create({ contentType: m[1], data })
  auditFrom(res, 'Uploaded image')
  res.status(201).json({ ok: true, url: `/api/media/${doc._id}` })
}
