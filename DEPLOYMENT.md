# Deploying the SAN Engineering Solutions website

Ubuntu VPS, Nginx in front, PM2 running the Node/Express API (which also serves the build), MongoDB for data, Certbot for SSL.

MongoDB: use a free MongoDB Atlas cluster (allow the server's IP) or install MongoDB on the VPS. Put the connection string in `MONGODB_URI`.

## 1. Server setup (once)

```bash
sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx git
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs
sudo npm i -g pm2
```

## 2. Get the code and build

```bash
sudo mkdir -p /var/www/san && sudo chown $USER /var/www/san
git clone <your-repo-url> /var/www/san && cd /var/www/san
npm ci
cp .env.example .env && nano .env      # MONGODB_URI, ADMIN_TOKEN, optional SMTP_* and MAIL_TO
npm run build                           # type check, build, prerender the eight pages into dist/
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

## 6. Releasing an update

```bash
cd /var/www/san && git pull && npm ci && npm run build && pm2 restart san-api
```

## Checks after launch

- Each of the eight routes loads, with and without a trailing slash; a made-up URL shows the 404 page.
- Send a test message from each of the three forms; confirm it appears at `/admin` and (if SMTP is set) the email arrives with Reply-To set to the sender.
- Sign in at `/admin`, add a job opening, and confirm it shows on `/careers`.
- `https://www.sanengineeringsolutions.com/sitemap.xml` and `/robots.txt` load.
- The old site's URLs are kept, so existing links and rankings carry over.

## Before launch

- Add the real photographs to `public/images/` (see the image list in the project notes). Pages show labelled placeholders until then.
- Confirm the items listed under "Not confirmed by SAN yet" in the brief.
