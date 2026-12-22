import mongoose from 'mongoose'
import type { Request, Response } from 'express'
import { Opening } from '../../models/Opening.ts'
import { HttpError } from '../../utils/httpError.ts'
import { auditFrom } from '../../services/audit.service.ts'

const closing = (d: string | null | undefined) => (d ? new Date(`${d}T23:59:59`) : null)
const idOf = (req: Request) => {
  const id = String(req.params.id)
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'Invalid id')
  return id
}

export const list = async (_req: Request, res: Response) => {
  res.json({ ok: true, openings: await Opening.find().sort({ createdAt: -1 }).lean() })
}

export const create = async (req: Request, res: Response) => {
  const { closesAt, ...rest } = req.body
  const doc = await Opening.create({ ...rest, closesAt: closing(closesAt) })
  auditFrom(res, 'Created opening', doc.title)
  res.status(201).json({ ok: true, opening: doc })
}

export const update = async (req: Request, res: Response) => {
  const { closesAt, ...rest } = req.body
  const patch: Record<string, unknown> = { ...rest }
  if (closesAt !== undefined) patch.closesAt = closing(closesAt)
  const doc = await Opening.findByIdAndUpdate(idOf(req), patch, { returnDocument: 'after' }).lean()
  if (!doc) throw new HttpError(404, 'Not found')
  auditFrom(res, 'Edited opening', doc.title)
  res.json({ ok: true, opening: doc })
}

export const remove = async (req: Request, res: Response) => {
  const doc = await Opening.findByIdAndDelete(idOf(req))
  if (!doc) throw new HttpError(404, 'Not found')
  auditFrom(res, 'Deleted opening', String(doc.title))
  res.json({ ok: true })
}
