import { Schema, model } from 'mongoose'

// Who did what in /admin.
const auditSchema = new Schema({ user: String, action: String, target: String, ip: String }, { timestamps: { createdAt: 'at', updatedAt: false } })
auditSchema.index({ at: -1 })
export const Audit = model('Audit', auditSchema)
