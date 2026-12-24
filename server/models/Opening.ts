import { Schema, model } from 'mongoose'

const openingSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    field: { type: String, required: true, trim: true, maxlength: 80 },
    // Client this role is hiring for. Empty means SAN's own opening.
    client: { type: String, trim: true, maxlength: 120, default: '' },
    location: { type: String, trim: true, maxlength: 120, default: '' },
    experience: { type: String, trim: true, maxlength: 60, default: '' },
    employmentType: { type: String, trim: true, maxlength: 60, default: '' },
    description: { type: String, trim: true, maxlength: 5000, default: '' },
    // Optional closing date: the job disappears from the site after this day.
    closesAt: { type: Date, default: null },
    active: { type: Boolean, default: true, index: true },
    // Set for jobs sent by another system through /api/integration.
    externalId: { type: String, index: { unique: true, sparse: true } },
  },
  { timestamps: true },
)

export const Opening = model('Opening', openingSchema)
