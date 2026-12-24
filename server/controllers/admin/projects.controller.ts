import mongoose from 'mongoose'
import type { Request, Response } from 'express'
import { Project } from '../../models/Project.ts'
import { HttpError } from '../../utils/httpError.ts'
import { auditFrom } from '../../services/audit.service.ts'

const find = async (id: string) => {
  const project = mongoose.isValidObjectId(id) ? await Project.findById(id) : null
  if (!project) throw new HttpError(404, 'Project not found')
  return project
}

export const list = async (_req: Request, res: Response) => {
  res.json({ ok: true, projects: await Project.find().sort({ order: 1, createdAt: -1 }).lean() })
}

export const create = async (req: Request, res: Response) => {
  const first = await Project.findOne().sort({ order: 1 }).lean()
  const project = await Project.create({ ...req.body, order: (first?.order ?? 0) - 1 }) // new ones start at the top
  auditFrom(res, 'Added project', project.name)
  res.status(201).json({ ok: true, project })
}

export const update = async (req: Request, res: Response) => {
  const project = await find(String(req.params.id))
  project.set(req.body)
  await project.save()
  auditFrom(res, 'Edited project', project.name)
  res.json({ ok: true, project })
}

export const remove = async (req: Request, res: Response) => {
  const project = await find(String(req.params.id))
  await project.deleteOne()
  auditFrom(res, 'Deleted project', project.name)
  res.json({ ok: true })
}

/** Body: { ids } in the order the projects should appear. */
export const reorder = async (req: Request, res: Response) => {
  const ids = (req.body as { ids: string[] }).ids.filter((id) => mongoose.isValidObjectId(id))
  await Promise.all(ids.map((id, order) => Project.updateOne({ _id: id }, { order })))
  auditFrom(res, 'Reordered projects')
  res.json({ ok: true })
}
