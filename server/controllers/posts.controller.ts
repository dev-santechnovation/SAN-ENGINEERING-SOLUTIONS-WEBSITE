import type { Request, Response } from 'express'
import { dbReady } from '../config/db.ts'
import { Content } from '../models/Content.ts'
import { Post } from '../models/Post.ts'

const blogOn = async () => ((await Content.findOne({ key: 'blog' }).lean())?.value as { enabled?: boolean } | undefined)?.enabled === true

/** Public: published posts only, without the article text. */
export const listPosts = async (_req: Request, res: Response) => {
  if (!dbReady()) {
    res.status(503).json({ ok: false, error: 'Blog is unavailable right now' })
    return
  }
  if (!(await blogOn())) {
    res.set('Cache-Control', 'no-cache').json({ ok: true, enabled: false, posts: [] })
    return
  }
  const posts = await Post.find({ status: 'published' }).sort({ order: 1, publishedAt: -1 }).select('-body -__v').limit(200).lean()
  res.set('Cache-Control', 'no-cache').json({ ok: true, enabled: true, posts })
}

export const getPost = async (req: Request, res: Response) => {
  const post = dbReady() && (await blogOn()) ? await Post.findOne({ slug: String(req.params.slug), status: 'published' }).select('-__v').lean() : null
  if (!post) {
    res.status(dbReady() ? 404 : 503).json({ ok: false, error: dbReady() ? 'Post not found' : 'Blog is unavailable right now' })
    return
  }
  res.set('Cache-Control', 'no-cache').json({ ok: true, post })
}
