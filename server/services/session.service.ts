import crypto from 'node:crypto'
import { env } from '../config/env.ts'
import { sha, safeEqual } from '../utils/crypto.ts'

// Admin sessions are standard HS256 JWTs signed with ADMIN_JWT_SECRET (falls back to ADMIN_TOKEN).
const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url')
const sign = (data: string) => crypto.createHmac('sha256', env.admin.jwtSecret).update(data).digest('base64url')

export function makeSession(user: string) {
  const iat = Math.floor(Date.now() / 1000)
  const data = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: user, role: 'admin', iat, exp: iat + env.admin.sessionMinutes * 60 })}`
  return `${data}.${sign(data)}`
}

/** Returns the signed-in user name, or null when the token is missing, forged or expired. */
export function sessionUser(token: string): string | null {
  const [h, p, sig] = token.split('.')
  if (!h || !p || !sig) return null
  if (!crypto.timingSafeEqual(sha(sig), sha(sign(`${h}.${p}`)))) return null
  try {
    const c = JSON.parse(Buffer.from(p, 'base64url').toString()) as { exp?: number; sub?: string }
    return Number(c.exp) > Date.now() / 1000 ? String(c.sub ?? 'admin') : null
  } catch {
    return null
  }
}

/** The static ADMIN_TOKEN still works as a backup key. */
export const isStaticToken = (token: string) => Boolean(env.admin.token) && safeEqual(token, env.admin.token)
