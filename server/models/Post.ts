import { Schema, model } from 'mongoose'

// Blog posts written in /admin. `order`, `featured` and `showOnHome` decide where a post appears.
const postSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: { type: String, default: '' },
    body: { type: String, default: '' },
    cover: { type: String, default: '' },
    category: { type: String, default: '' },
    author: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    featured: { type: Boolean, default: false },
    showOnHome: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true },
)
export const Post = model('Post', postSchema)
