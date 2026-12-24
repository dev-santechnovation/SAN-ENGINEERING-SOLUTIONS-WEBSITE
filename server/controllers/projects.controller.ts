import type { Request, Response } from 'express'
import { dbReady } from '../config/db.ts'
import { Project } from '../models/Project.ts'

/** Public: published projects only, in the order set in /admin. */
export const listProjects = async (_req: Request, res: Response) => {
  if (!dbReady()) {
    res.status(503).json({ ok: false, error: 'Projects are unavailable right now' })
    return
  }
  const projects = await Project.find({ status: 'published' }).sort({ order: 1, createdAt: -1 }).select('-__v').limit(200).lean()
  res.set('Cache-Control', 'no-cache').json({ ok: true, projects })
}
