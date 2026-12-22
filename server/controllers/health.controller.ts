import type { Request, Response } from 'express'
import { dbReady } from '../config/db.ts'
import { env } from '../config/env.ts'
import { transporter } from '../services/mail.service.ts'

export const health = (_req: Request, res: Response) => {
  res.json({ ok: true, db: dbReady(), mail: Boolean(transporter), admin: env.admin.enabled })
}
