import { Schema, model } from 'mongoose'

// Editable site content from /admin (contact details, testimonials, leadership). One document per key.
const contentSchema = new Schema(
  { key: { type: String, required: true, unique: true }, value: { type: Schema.Types.Mixed, default: null } },
  { timestamps: true },
)
export const Content = model('Content', contentSchema)

