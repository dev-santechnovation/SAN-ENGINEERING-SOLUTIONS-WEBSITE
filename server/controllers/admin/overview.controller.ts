import type { Request, Response } from 'express'
import { dbReady } from '../../config/db.ts'
import { env } from '../../config/env.ts'
import { Submission } from '../../models/Submission.ts'
import { Opening } from '../../models/Opening.ts'
import { Content } from '../../models/Content.ts'
import { Audit } from '../../models/Audit.ts'
import { getFeedOpenings, feedStatus } from '../../services/careerFeed.service.ts'
import { transporter } from '../../services/mail.service.ts'
import { auditFrom } from '../../services/audit.service.ts'
import { Project } from '../../models/Project.ts'
import { Post } from '../../models/Post.ts'

type Count = { _id: string; n: number }

export const summary = async (_req: Request, res: Response) => {
  const [byKind, byStatus, recent, own, hidden, feed, latest, weekly, notEmailed] = await Promise.all([
    Submission.aggregate<Count>([{ $group: { _id: '$kind', n: { $sum: 1 } } }]),
    Submission.aggregate<Count>([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
    Submission.countDocuments({ createdAt: { $gte: new Date(Date.now() - 7 * 864e5) } }),
    Opening.countDocuments({ active: true }),
    Opening.countDocuments({ active: false }),
    getFeedOpenings(),
    Submission.find().sort({ createdAt: -1 }).limit(5).select('kind name email status createdAt').lean(),
    Submission.aggregate<{ _id: Date; n: number }>([
      { $match: { createdAt: { $gte: new Date(Date.now() - 56 * 864e5) } } },
      { $group: { _id: { $dateTrunc: { date: '$createdAt', unit: 'week' } }, n: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
    Submission.countDocuments({ mailed: false }),
  ])
  const clients: Record<string, number> = {}
  for (const o of feed) {
    const c = o.client || 'SAN Engineering Solutions'
    clients[c] = (clients[c] ?? 0) + 1
  }
  res.json({
    ok: true,
    submissions: {
      total: byKind.reduce((a, r) => a + r.n, 0),
      last7days: recent,
      byKind: Object.fromEntries(byKind.map((r) => [r._id, r.n])),
      byStatus: Object.fromEntries(byStatus.map((r) => [r._id, r.n])),
      latest,
    },
    openings: { created: own, hidden, feed: feed.length, byClient: clients },
    perWeek: weekly.map((w) => ({ week: w._id.toISOString().slice(0, 10), n: w.n })),
    health: { db: dbReady(), mail: Boolean(transporter), feed: { ...feedStatus, count: feed.length }, notEmailed },
    system: { mail: Boolean(env.smtp.host && env.smtp.user), mailTo: env.smtp.mailTo ?? '' },
  })
}

export const feedOpenings = async (_req: Request, res: Response) => {
  res.json({ ok: true, openings: await getFeedOpenings() })
}

export const activity = async (_req: Request, res: Response) => {
  res.json({ ok: true, items: await Audit.find().sort({ at: -1 }).limit(200).lean() })
}

/** Full backup (no uploaded files): submissions, openings and edited content as one JSON download. */
export const backup = async (_req: Request, res: Response) => {
  const [submissions, openings, content, posts, projects] = await Promise.all([Submission.find().lean(), Opening.find().lean(), Content.find().lean(), Post.find().lean(), Project.find().lean()])
  auditFrom(res, 'Downloaded backup')
  res.set({ 'Content-Type': 'application/json', 'Content-Disposition': `attachment; filename="san-backup-${new Date().toISOString().slice(0, 10)}.json"` })
  res.send(JSON.stringify({ exportedAt: new Date().toISOString(), submissions, openings, content, posts, projects }, null, 2))
}
