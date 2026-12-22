import mongoose from 'mongoose'
import type { Request, Response } from 'express'
import { dbReady } from '../config/db.ts'
import { Content } from '../models/Content.ts'
import { Media } from '../models/Media.ts'

/** Public: edited site content. The site falls back to its built-in text for anything not edited. */
export const getPublicContent = async (_req: Request, res: Response) => {
  if (!dbReady()) {
    res.set('Cache-Control', 'no-store').json({ ok: true, content: {} })
    return
  }
  const docs = await Content.find().lean()
  res.set('Cache-Control', 'no-cache').json({ ok: true, content: Object.fromEntries(docs.map((d) => [d.key, d.value])) })
}

/** Public: an image uploaded from the admin. */
export const getMedia = async (req: Request, res: Response) => {
  const id = String(req.params.id)
  const m = dbReady() && mongoose.isValidObjectId(id) ? await Media.findById(id).lean() : null
  if (!m) {
    res.status(404).end()
    return
  }
  res.set({ 'Content-Type': m.contentType, 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' })
  res.send(Buffer.from(m.data.buffer))
}
