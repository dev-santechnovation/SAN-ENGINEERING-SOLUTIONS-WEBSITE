// One command for local work: starts the API (port 3001) and the website (Vite, port 5173) together.
import { spawn } from 'node:child_process'

const run = (name, args) => {
  const p = spawn(process.execPath, args, { stdio: 'inherit', env: process.env })
  p.on('exit', (code) => {
    console.log(`[${name}] stopped (code ${code}). Stopping the other process too.`)
    process.exit(code ?? 0)
  })
  return p
}
const procs = [
  run('api', ['node_modules/tsx/dist/cli.mjs', 'watch', 'server/index.ts']),
  run('web', ['node_modules/vite/bin/vite.js']),
]
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => procs.forEach((p) => p.kill()))
