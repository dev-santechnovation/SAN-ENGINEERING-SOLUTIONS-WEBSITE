import crypto from 'node:crypto'
import { env } from '../config/env.ts'
import { dbReady } from '../config/db.ts'
import { AdminSetting } from '../models/AdminSetting.ts'

const KEY_LEN = 32
const params = { N: 16384, r: 8, p: 1 }

export const hashPassword = (pass: string, salt = crypto.randomBytes(16).toString('hex')) =>
  `scrypt:${salt}:${crypto.scryptSync(pass, Buffer.from(salt, 'hex'), KEY_LEN, params).toString('hex')}`

/** A password changed from the admin lives in MongoDB and wins over ADMIN_PASS_HASH in .env. */
export async function verifyPassword(pass: string) {
  const saved = dbReady() ? ((await AdminSetting.findOne({ key: 'passHash' }).lean().catch(() => null))?.value as string | undefined) : undefined
  const [alg, salt, hash] = (saved || env.admin.passHash).split(':')
  if (alg !== 'scrypt' || !salt || !hash) return false
  const got = crypto.scryptSync(pass, Buffer.from(salt, 'hex'), KEY_LEN, params)
  return crypto.timingSafeEqual(got, Buffer.from(hash, 'hex'))
}

export const savePassword = (pass: string) =>
  AdminSetting.findOneAndUpdate({ key: 'passHash' }, { value: hashPassword(pass) }, { upsert: true })
