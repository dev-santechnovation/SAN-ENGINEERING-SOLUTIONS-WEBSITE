import type { NextFunction, Request, Response } from 'express'
import { HttpError } from '../utils/httpError.ts'

/** Unknown /api routes. */
export const apiNotFound = (_req: Request, res: Response) => void res.status(404).json({ ok: false })

/** Last stop: HttpError keeps its status and message, anything else is a logged 500 with no details sent out. */
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) {
    res.status(err.status).json({ ok: false, error: err.message, ...err.extra })
    return
  }
  // body-parser problems (bad JSON, body too large) are the client's fault
  const status = (err as { status?: number })?.status
  if (typeof status === 'number' && status >= 400 && status < 500) {
    res.status(status).json({ ok: false })
    return
  }
  console.error(err instanceof Error ? err.message : err)
  res.status(500).json({ ok: false })
}
