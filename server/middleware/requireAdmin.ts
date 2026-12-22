import type { NextFunction, Request, Response } from 'express'
import { env } from '../config/env.ts'
import { sessionUser, isStaticToken } from '../services/session.service.ts'

/** Admin routes need a valid session JWT (or the backup ADMIN_TOKEN) in the Authorization header. */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!env.admin.enabled) {
    res.status(503).json({ ok: false, error: 'Admin is disabled: set ADMIN_TOKEN (16+ characters)' })
    return
  }
  const given = /^Bearer (.+)$/.exec(req.get('authorization') ?? '')?.[1] ?? ''
  const user = sessionUser(given) ?? (isStaticToken(given) ? 'token' : null)
  if (!user) {
    res.status(401).json({ ok: false, error: 'Session expired or invalid' })
    return
  }
  res.locals.user = user
  next()
}
