import { Schema, model } from 'mongoose'

// Projects shown on /projects, managed in /admin. `order` decides the position.
const projectSchema = new Schema(
  {
    name: { type: String, required: true },
    industry: { type: String, default: '' },
    summary: { type: String, default: '' },
    done: { type: [String], default: [] },
    tools: { type: [String], default: [] },
    result: { type: String, default: '' },
    image: { type: String, default: '' },
    link: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
)
export const Project = model('Project', projectSchema)
