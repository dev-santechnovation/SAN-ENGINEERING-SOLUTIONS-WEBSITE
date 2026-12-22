import type { Request, Response } from 'express'
import { env } from '../../config/env.ts'
import { safeEqual } from '../../utils/crypto.ts'
import { HttpError } from '../../utils/httpError.ts'
import { makeSession } from '../../services/session.service.ts'
import { verifyPassword, savePassword } from '../../services/password.service.ts'
import { audit, auditFrom } from '../../services/audit.service.ts'

// 5 wrong attempts from one IP lock the sign-in for 15 minutes.
const MAX_TRIES = 5
const LOCK_MS = 15 * 60_000
const fails = new Map<string, { n: number; until: number }>()

export async function login(req: Request, res: Response) {
  if (!env.admin.enabled || !env.admin.user) throw new HttpError(503, 'Admin login is not configured')
  const ip = req.ip ?? 'ip'
  const f = fails.get(ip)
  if (f && f.until > Date.now()) throw new HttpError(429, `Too many attempts. Try again in ${Math.ceil((f.until - Date.now()) / 60000)} minutes.`)

  const { username, password } = (req.body ?? {}) as { username?: unknown; password?: unknown }
  const ok = typeof username === 'string' && safeEqual(username, env.admin.user) && typeof password === 'string' && (await verifyPassword(password))
  if (!ok) {
    const n = (f?.n ?? 0) + 1
    fails.set(ip, { n: n >= MAX_TRIES ? 0 : n, until: n >= MAX_TRIES ? Date.now() + LOCK_MS : 0 })
    throw new HttpError(401, n >= MAX_TRIES ? 'Too many attempts. Locked for 15 minutes.' : 'Wrong username or password')
  }
  fails.delete(ip)
  audit(env.admin.user, 'Signed in', '', ip)
  res.json({ ok: true, token: makeSession(env.admin.user) })
}

export async function changePassword(req: Request, res: Response) {
  const { current, next } = req.body as { current: string; next: string }
  if (!(await verifyPassword(current))) throw new HttpError(403, 'Current password is wrong')
  await savePassword(next)
  auditFrom(res, 'Changed admin password')
  res.json({ ok: true })
}
