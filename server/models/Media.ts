import { Schema, model } from 'mongoose'

// Images uploaded from /admin, kept in MongoDB and served at /api/media/:id.
const mediaSchema = new Schema(
  { contentType: { type: String, required: true }, data: { type: Buffer, required: true } },
  { timestamps: true },
)
export const Media = model('Media', mediaSchema)

