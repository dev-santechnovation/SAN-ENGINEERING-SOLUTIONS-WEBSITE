import { Schema, model } from 'mongoose'

export const kinds = ['contact', 'training', 'resume'] as const
export const statuses = ['new', 'in-progress', 'shortlisted', 'closed'] as const

const submissionSchema = new Schema(
  {
    kind: { type: String, enum: kinds, required: true, index: true },
    status: { type: String, enum: statuses, default: 'new', index: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    // Everything else the form sent (company, need, program, field, ...).
    fields: { type: Schema.Types.Mixed, default: {} },
    // Uploaded file, kept in the document (limits are 10 MB / 5 MB, under Mongo's 16 MB cap).
    file: {
      type: new Schema(
        { filename: String, contentType: String, size: Number, data: Buffer },
        { _id: false },
      ),
      select: false,
    },
    owner: { type: String, trim: true, maxlength: 80, default: '' },
    replies: { type: [new Schema({ at: Date, by: String, subject: String, body: String }, { _id: false })], default: [] },
    notes: { type: String, trim: true, maxlength: 2000, default: '' },
    hasFile: { type: Boolean, default: false },
    mailed: { type: Boolean, default: false },
    ip: String,
  },
  { timestamps: true },
)

export const Submission = model('Submission', submissionSchema)
