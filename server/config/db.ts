import mongoose from 'mongoose'
import { env } from './env.ts'

/** Connects once. Returns false (and logs) when MONGODB_URI is missing or unreachable. */
export async function connectDb(uri = env.mongoUri): Promise<boolean> {
  if (!uri) {
    console.error('MONGODB_URI is not set: submissions and job openings are unavailable')
    return false
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 })
    console.log('MongoDB connected')
    return true
  } catch (err) {
    console.error('MongoDB connection failed:', err instanceof Error ? err.message : err)
    return false
  }
}

export const dbReady = () => mongoose.connection.readyState === 1
