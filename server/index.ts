import 'dotenv/config'
import os from 'node:os'
import { createApp } from './app.ts'
import { connectDb } from './config/db.ts'
import { env } from './config/env.ts'
import { transporter } from './services/mail.service.ts'

const db = await connectDb()
createApp().listen(env.port, env.host, () => {
  console.log(`API listening on ${env.host}:${env.port} (db ${db ? 'ok' : 'NOT connected'}, mail ${transporter ? 'ok' : 'NOT configured'})`)
  if (env.host !== '0.0.0.0') return
  // The addresses other computers on the same network can use
  for (const net of Object.values(os.networkInterfaces()).flat()) {
    if (net?.family === 'IPv4' && !net.internal) console.log(`Network: http://${net.address}:${env.port}`)
  }
})
