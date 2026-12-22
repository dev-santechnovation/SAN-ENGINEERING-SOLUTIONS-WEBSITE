import 'dotenv/config'
import { createApp } from './app.ts'
import { connectDb } from './config/db.ts'
import { env } from './config/env.ts'
import { transporter } from './services/mail.service.ts'

const db = await connectDb()
createApp().listen(env.port, env.host, () => {
  console.log(`API listening on ${env.host}:${env.port} (db ${db ? 'ok' : 'NOT connected'}, mail ${transporter ? 'ok' : 'NOT configured'})`)
})
