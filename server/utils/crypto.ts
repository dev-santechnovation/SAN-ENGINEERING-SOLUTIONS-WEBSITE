import crypto from 'node:crypto'

export const sha = (s: string) => crypto.createHash('sha256').update(s).digest()

/** Constant-time string comparison (hashes first, so lengths never leak). */
export const safeEqual = (a: string, b: string) => crypto.timingSafeEqual(sha(a), sha(b))

export const escapeRegex = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
