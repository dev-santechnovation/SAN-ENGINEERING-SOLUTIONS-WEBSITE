import type { NextFunction, Request, Response } from 'express'
import { env } from '../config/env.ts'
import { safeEqual } from '../utils/crypto.ts'

export function requireApiKey(req: Request, res: Response, next: NextFunction) {
  if (env.integrationKey.length < 24) {
    res.status(503).json({ ok: false, error: 'Integration is off: set INTEGRATION_API_KEY (24+ characters)' })
    return
  }
  if (!safeEqual(req.get('x-api-key') ?? '', env.integrationKey)) {
    res.status(401).json({ ok: false, error: 'Invalid API key' })
    return
  }
  res.locals.user = 'integration'
  next()
}
