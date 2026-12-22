import { Schema, model } from 'mongoose'

// Admin-only settings (for example a changed admin password hash). Never sent to the public site.
const settingSchema = new Schema({ key: { type: String, required: true, unique: true }, value: { type: Schema.Types.Mixed } }, { timestamps: true })
export const AdminSetting = model('AdminSetting', settingSchema)

