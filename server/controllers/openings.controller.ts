import type { Request, Response } from 'express'
import { dbReady } from '../config/db.ts'
import { Opening } from '../models/Opening.ts'
import { getFeedOpenings } from '../services/careerFeed.service.ts'

/** Public. Openings created in /admin first, then the live jobs from the career feeds. Either source may be down. */
export const listPublicOpenings = async (_req: Request, res: Response) => {
  const [own, feed] = await Promise.all([
    dbReady()
      ? Opening.find({ active: true, $or: [{ closesAt: null }, { closesAt: { $exists: false } }, { closesAt: { $gte: new Date() } }] })
          .sort({ createdAt: -1 })
          .select('title field client location experience employmentType description createdAt')
          .lean()
      : [],
    getFeedOpenings(),
  ])
  // A job sent through the integration API may also be in the public feed: show it once
  const key = (j: { title?: unknown; client?: unknown }) => `${j.title}|${j.client ?? ''}`.toLowerCase()
  const mine = new Set(own.map(key))
  const openings = [...own, ...feed.filter((j) => !mine.has(key(j)))]
  // Never let a browser or proxy keep an empty list: it may only mean a source was briefly down.
  res.set('Cache-Control', openings.length ? 'public, max-age=60' : 'no-store')
  res.json({ ok: true, openings })
}
