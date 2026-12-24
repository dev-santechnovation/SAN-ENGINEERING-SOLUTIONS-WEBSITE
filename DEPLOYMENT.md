# Deploying the SAN Engineering Solutions website (Docker)

Three containers: **nginx** (port 80), **app** (website and API) and **mongo** (database).
The server needs only Docker (with Compose) and Git.

## Install (once)

If the repository is private, sign in to a GitHub account that has access when `git clone` asks.

```bash
git clone https://github.com/dev-santechnovation/SAN-ENGINEERING-SOLUTIONS-WEBSITE.git
cd SAN-ENGINEERING-SOLUTIONS-WEBSITE
docker run --rm -it -v "${PWD}:/setup" node:24-alpine node /setup/scripts/setup-env.mjs
docker compose up -d --build
```

The third command asks for an admin username and password and creates `.env`.
The same commands work on Linux and in Windows PowerShell with Docker Desktop. On Linux, put `sudo` before `docker` if it says permission denied.

Open `http://<server-ip>/` for the website and `http://<server-ip>/admin` for the admin.

## Everyday commands

| Task | Command |
|---|---|
| Update to the latest code | `git pull` then `docker compose up -d --build` |
| See status | `docker compose ps` |
| See logs | `docker compose logs -f app` |
| Stop | `docker compose down` |
| Back up the database | `docker compose exec mongo mongodump --archive=/tmp/san.gz --gzip` then `docker compose cp mongo:/tmp/san.gz .` |

`docker compose down -v` deletes the database. Do not use `-v` on the server.

## Settings (`.env`)

Email for the forms: fill in `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` and `MAIL_TO`, then run `docker compose up -d`.
If a value contains `$`, wrap it in single quotes.

Port 80 already in use: add `HTTP_PORT=8080` to `.env`.

## Going public

1. Ask the internet provider for a static public IP and point the domain's DNS A records to it.
2. On the router, forward ports 80 and 443 to the server. Do not forward 3001 or 27017.
3. Set up HTTPS before using `/admin` over the internet. This setup serves plain HTTP only, so a password typed there can be read on the way.

## Without Docker

Needs Git, Node.js 24 and MongoDB Community Server (running on the same computer).

```bash
git clone https://github.com/dev-santechnovation/SAN-ENGINEERING-SOLUTIONS-WEBSITE.git
cd SAN-ENGINEERING-SOLUTIONS-WEBSITE
npm ci
node scripts/setup-env.mjs
```

The setup script sets `HOST=0.0.0.0`, so other computers on the network can open the site. Then:

```bash
npm run build
npm i -g pm2
pm2 start ecosystem.config.cjs
pm2 save
```

Open `http://<server-ip>:3001/`. To start the site again after a reboot, run `pm2 startup` (Linux) and the command it prints. On Windows, run `pm2 resurrect` from Task Scheduler at logon.

Update later: `git pull`, `npm ci`, `npm run build`, `pm2 restart san-api`.

## Automatic deployment (optional, Linux server)

Every push to `main` is built and tested on GitHub. To have the server release it too (only with a **private** repository: on a public one, outsiders can get their code to run on a self-hosted runner):

1. Clone the project to `/var/www/san` (instead of the folder above) as a normal user in the `docker` group.
2. Add a read-only deploy key so `git fetch` works without a password (GitHub > Settings > Deploy keys), and use the SSH clone URL.
3. GitHub > Settings > Actions > Runners > New self-hosted runner (Linux). Add the label `san-web` and install it as a service: `sudo ./svc.sh install $USER && sudo ./svc.sh start`.
4. GitHub > Settings > Secrets and variables > Actions > Variables: add `DEPLOY_ENABLED` = `true`.

## Problems

- `mongo` keeps restarting on an old computer: the CPU lacks AVX. Change `image: mongo:8` to `image: mongo:4.4` and, in the health check, `mongosh` to `mongo`.
- Check the database: `http://<server-ip>/api/health` should show `"db":true`.
