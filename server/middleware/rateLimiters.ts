import { rateLimit } from 'express-rate-limit'

const common = { standardHeaders: true, legacyHeaders: false, message: { ok: false } } as const

/** Public form posts only: 8 per 15 minutes per IP. Reading data and the admin have their own limits. */
export const formLimiter = rateLimit({
  ...common,
  windowMs: 15 * 60 * 1000,
  limit: 8,
  skip: (req) => req.method !== 'POST' || req.path.startsWith('/admin') || req.path.startsWith('/integration'),
})

/** Admin API: failed requests count, successful ones do not. */
export const adminLimiter = rateLimit({ ...common, windowMs: 15 * 60 * 1000, limit: 30, skipSuccessfulRequests: true })
