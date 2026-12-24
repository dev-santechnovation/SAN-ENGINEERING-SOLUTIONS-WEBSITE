import mongoose from 'mongoose'
import type { Request, Response } from 'express'
import { Post } from '../../models/Post.ts'
import { HttpError } from '../../utils/httpError.ts'
import { auditFrom } from '../../services/audit.service.ts'

const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'post'

async function freeSlug(wanted: string, ownId?: string) {
  const base = slugify(wanted)
  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`
    const taken = await Post.exists({ slug, ...(ownId && { _id: { $ne: ownId } }) })
    if (!taken) return slug
  }
}

const find = async (id: string) => {
  const post = mongoose.isValidObjectId(id) ? await Post.findById(id) : null
  if (!post) throw new HttpError(404, 'Blog post not found')
  return post
}

/** Only one post can be the featured one. */
const keepOneFeatured = (id: unknown) => Post.updateMany({ _id: { $ne: id } }, { featured: false })

export const list = async (_req: Request, res: Response) => {
  res.json({ ok: true, posts: await Post.find().sort({ order: 1, createdAt: -1 }).lean() })
}

export const create = async (req: Request, res: Response) => {
  const first = await Post.findOne().sort({ order: 1 }).lean()
  const post = await Post.create({
    ...req.body,
    slug: await freeSlug(req.body.slug || req.body.title),
    order: (first?.order ?? 0) - 1, // new posts start at the top
    publishedAt: req.body.status === 'published' ? new Date() : null,
  })
  if (post.featured) await keepOneFeatured(post._id)
  auditFrom(res, 'Added blog post', post.title)
  res.status(201).json({ ok: true, post })
}

export const update = async (req: Request, res: Response) => {
  const post = await find(String(req.params.id))
  const { slug, ...changes } = req.body
  post.set(changes)
  if (slug && slug !== post.slug) post.slug = await freeSlug(slug, String(post._id))
  if (post.status === 'published' && !post.publishedAt) post.publishedAt = new Date()
  await post.save()
  if (post.featured) await keepOneFeatured(post._id)
  auditFrom(res, 'Edited blog post', post.title)
  res.json({ ok: true, post })
}

export const remove = async (req: Request, res: Response) => {
  const post = await find(String(req.params.id))
  await post.deleteOne()
  auditFrom(res, 'Deleted blog post', post.title)
  res.json({ ok: true })
}

/** Body: { ids } in the order the posts should appear. */
export const reorder = async (req: Request, res: Response) => {
  const ids = (req.body as { ids: string[] }).ids.filter((id) => mongoose.isValidObjectId(id))
  await Promise.all(ids.map((id, order) => Post.updateOne({ _id: id }, { order })))
  auditFrom(res, 'Reordered blog posts')
  res.json({ ok: true })
}
