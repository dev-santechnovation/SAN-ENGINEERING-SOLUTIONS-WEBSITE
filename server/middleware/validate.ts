import type { NextFunction, Request, Response } from 'express'
import type { ZodType } from 'zod'

/** Validate req.body (or req.query) with a zod schema; on success the parsed value replaces it. */
export const validate = (schema: ZodType, source: 'body' | 'query' = 'body') => (req: Request, res: Response, next: NextFunction) => {
  const parsed = schema.safeParse(req[source])
  if (!parsed.success) {
    res.status(400).json({ ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid data' })
    return
  }
  if (source === 'body') req.body = parsed.data
  else res.locals.query = parsed.data
  next()
}
