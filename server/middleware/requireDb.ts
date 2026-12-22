import type { NextFunction, Request, Response } from 'express'
import { dbReady } from '../config/db.ts'

export const requireDb = (_req: Request, res: Response, next: NextFunction) =>
  dbReady() ? next() : void res.status(503).json({ ok: false, error: 'Database unavailable' })
