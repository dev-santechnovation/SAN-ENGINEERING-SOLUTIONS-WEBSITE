// Creates .env for the Docker setup: random secrets and the admin login.
// docker run --rm -it -v "${PWD}:/setup" node:24-alpine node /setup/scripts/setup-env.mjs
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const target = path.join(root, '.env')
if (fs.existsSync(target)) {
  console.log('.env already exists, nothing changed.')
  process.exit(0)
}

function ask(question, hidden = false) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true })
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close()
      if (hidden) process.stdout.write('\n')
      resolve(answer.trim())
    })
    if (hidden) rl._writeToOutput = () => {}
  })
}

const user = process.env.SETUP_USER || (await ask('Admin username [admin]: ')) || 'admin'
let pass = process.env.SETUP_PASSWORD
while (!pass || pass.length < 10) {
  if (!process.stdin.isTTY) throw new Error('Set SETUP_PASSWORD (10+ characters) or run with -it')
  pass = await ask('Admin password (10+ characters, typing is hidden): ', true)
}

const salt = crypto.randomBytes(16)
const hash = crypto.scryptSync(pass, salt, 32, { N: 16384, r: 8, p: 1 })
const values = {
  HOST: '0.0.0.0', // open the site on the network IP too
  ADMIN_USER: user,
  ADMIN_PASS_HASH: `scrypt:${salt.toString('hex')}:${hash.toString('hex')}`,
  ADMIN_TOKEN: crypto.randomBytes(24).toString('hex'),
  ADMIN_JWT_SECRET: crypto.randomBytes(32).toString('hex'),
  INTEGRATION_API_KEY: crypto.randomBytes(32).toString('hex'),
}

let text = fs.readFileSync(path.join(root, '.env.example'), 'utf8').replace(/\r\n/g, '\n')
for (const [key, value] of Object.entries(values)) text = text.replace(new RegExp(`^${key}=.*$`, 'm'), () => `${key}=${value}`)
fs.writeFileSync(target, text, { mode: 0o600 })
// Give the file to whoever owns the project folder, not to the container's root user
try {
  const { uid, gid } = fs.statSync(root)
  fs.chownSync(target, uid, gid)
} catch {
  /* Windows folders have no Unix owner */
}
console.log('.env created. Add SMTP_* and MAIL_TO in it if the forms should send email.')
