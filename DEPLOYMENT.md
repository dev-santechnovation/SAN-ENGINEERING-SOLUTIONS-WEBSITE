# Deploying the SAN Engineering Solutions website

Ubuntu server (your own physical machine or a VPS), Nginx in front, PM2 running the Node/Express API (which also serves the build), MongoDB for data, Certbot for SSL.

MongoDB: use a free MongoDB Atlas cluster (allow the server's IP) or install MongoDB on the VPS. Put the connection string in `MONGODB_URI`.

## 1. Server setup (once)

```bash
sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx git
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash - && sudo apt install -y nodejs
sudo npm i -g pm2
```

## 2. Get the code and build

```bash
sudo mkdir -p /var/www/san && sudo chown $USER /var/www/san
git clone <your-repo-url> /var/www/san && cd /var/www/san
npm ci
cp .env.example .env && nano .env      # MONGODB_URI, ADMIN_TOKEN, optional SMTP_* and MAIL_TO
npm run build                           # type check, build, prerender all pages into dist/
```

`.env` stays on the server. It is git-ignored and never goes into frontend code.

## 3. Start the API with PM2

```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup        # run the command it prints so PM2 starts on boot
curl http://127.0.0.1:3001/api/health     # {"ok":true,"db":true,"mail":true,"admin":true}
```

`db:false` means `MONGODB_URI` is wrong or unreachable. `mail:false` means an SMTP variable is missing (forms still save to MongoDB). `admin:false` means `ADMIN_TOKEN` is missing or under 16 characters.

## 4. Nginx

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/sanengineeringsolutions.com
sudo ln -s /etc/nginx/sites-available/sanengineeringsolutions.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

Edit `root` in the file if the site is not in `/var/www/san`.

## 5. SSL

Point the DNS A records for `sanengineeringsolutions.com` and `www` at the server, then:

```bash
sudo certbot --nginx -d sanengineeringsolutions.com -d www.sanengineeringsolutions.com
sudo certbot renew --dry-run
```

## 6. Releasing an update by hand

```bash
bash /var/www/san/deploy/deploy.sh
```

## 7. Automatic deployment (CI/CD)

Every push to `main` runs lint, build and API tests on GitHub. When automatic deployment is on, the server then releases that code itself. The server connects out to GitHub, so no SSH port has to be opened.

Do sections 1 to 5 first, then on the server:

1. Run everything as one normal user (not root): the app folder, PM2 and the runner.
2. The repository is private. Give the server read access with a deploy key: `ssh-keygen -t ed25519 -f ~/.ssh/san_deploy -N ""`, add `~/.ssh/san_deploy.pub` under GitHub > Settings > Deploy keys (read only), add it to `~/.ssh/config` for github.com, and clone with the SSH URL.
3. GitHub > Settings > Actions > Runners > New self-hosted runner (Linux). Run the commands shown there, add the label `san-web`, then `sudo ./svc.sh install $USER && sudo ./svc.sh start`.
4. GitHub > Settings > Secrets and variables > Actions > Variables: add `DEPLOY_ENABLED` = `true`.

## Physical server notes

- Ask the internet provider for a static public IP and point the DNS A records to it.
- On the router, forward ports 80 and 443 to the server, and give the server a fixed local IP.
- Firewall: `sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && sudo ufw enable`. Do not open ports 3001 or 27017.
- Keep the server on a UPS and back up MongoDB regularly (`mongodump`).

## Checks after launch

- Every page in the menu and footer loads, with and without a trailing slash; a made-up URL shows the 404 page.
- Send a test message from each of the three forms; confirm it appears at `/admin` and (if SMTP is set) the email arrives with Reply-To set to the sender.
- Sign in at `/admin`, add a job opening, and confirm it shows on `/careers`.
- `https://www.sanengineeringsolutions.com/sitemap.xml` and `/robots.txt` load.
- The old site's URLs are kept, so existing links and rankings carry over.

## Before launch

- Add the real photographs to `public/images/` (see the image list in the project notes). Pages show labelled placeholders until then.
- Confirm the items listed under "Not confirmed by SAN yet" in the brief.
