import type { Response } from 'express'
import { dbReady } from '../config/db.ts'
import { Audit } from '../models/Audit.ts'

/** Record an admin action. Never blocks or fails the request. */
export function audit(user: string, action: string, target = '', ip = '') {
  if (dbReady()) void Audit.create({ user, action, target: target.slice(0, 200), ip }).catch(() => {})
}

/** Same, taking the signed-in user from the response (set by requireAdmin). */
export const auditFrom = (res: Response, action: string, target = '') => audit(String(res.locals.user ?? 'admin'), action, target)
