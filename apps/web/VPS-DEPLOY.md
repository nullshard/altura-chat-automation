# Deploy frontend to your VPS (build locally)

Build the Next.js app on your machine (no memory limit), then run it on your VPS.

---

## 1. Build locally

From the **repo root**:

```bash
pnpm install
pnpm --filter web build
```

This writes the app into `apps/web/.next/`. With `output: 'standalone'`, Next.js also creates:

- `apps/web/.next/standalone/` — minimal Node server + deps (what you run on the VPS)
- `apps/web/.next/static/` — static assets (must sit next to standalone)

---

## 2. Package for the VPS

From the **repo root**:

```bash
cd apps/web

# Create a deploy folder with everything needed to run
mkdir -p .next/standalone/.next
cp -r .next/static .next/standalone/.next/
cp -r public .next/standalone/ 2>/dev/null || true
```

Then copy **the contents of** `apps/web/.next/standalone/` to your VPS (see below). On the VPS you will run `node server.js` from that directory.

Optional: make a tarball to upload:

```bash
cd apps/web/.next/standalone
tar czvf ../../web-standalone.tar.gz .
# Upload web-standalone.tar.gz to the VPS, then there: tar xzvf web-standalone.tar.gz
```

---

## 3. Copy to the VPS

Using `rsync` (from your machine, repo root):

```bash
# First ensure standalone has static and public
cd apps/web
mkdir -p .next/standalone/.next
cp -r .next/static .next/standalone/.next/
cp -r public .next/standalone/ 2>/dev/null || true

# Sync to VPS (replace user and host)
rsync -avz --delete .next/standalone/ user@YOUR_VPS_IP:/opt/web-app/
```

Or with `scp` after making the tarball:

```bash
scp apps/web/web-standalone.tar.gz user@YOUR_VPS_IP:/opt/
# On VPS: cd /opt && mkdir -p web-app && cd web-app && tar xzvf ../web-standalone.tar.gz
```

---

## 4. Run on the VPS

**Requirements:** Node.js 20+ on the VPS.

```bash
cd /opt/web-app   # or wherever you put the standalone contents

# PORT and HOST for binding (e.g. reverse proxy or direct access)
export PORT=3000
export HOSTNAME=0.0.0.0

node server.js
```

To run in the background (e.g. with `nohup`):

```bash
PORT=3000 HOSTNAME=0.0.0.0 nohup node server.js > web.log 2>&1 &
```

---

## 5. (Optional) Run as a systemd service

Create `/etc/systemd/system/web-frontend.service`:

```ini
[Unit]
Description=Altura web frontend
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/web-app
Environment=PORT=3000
Environment=NODE_ENV=production
Environment=HOSTNAME=0.0.0.0
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```

Then:

```bash
sudo systemctl daemon-reload
sudo systemctl enable web-frontend
sudo systemctl start web-frontend
sudo systemctl status web-frontend
```

---

## 6. (Optional) Nginx in front

If you put Nginx in front (HTTPS, domain, proxy to Node):

```nginx
server {
    listen 80;
    server_name your-domain.com;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Use certbot for SSL if needed.

---

## Environment variables

If the app needs env vars (e.g. `NEXT_PUBLIC_*`, API URL), set them on the VPS before running `node server.js`, or in the systemd unit with `Environment=KEY=value`. Build-time `NEXT_PUBLIC_*` are baked in at **build** time, so set them when you run `pnpm --filter web build` locally (e.g. in `.env.local` or export before the command).

---

## Alternative: Docker on the VPS

If your VPS has enough RAM to build (or you build the image locally and transfer it):

**Build image locally** (from repo root):

```bash
docker build -f apps/web/Dockerfile -t web-frontend:latest .
```

**Transfer and run on VPS:**

- Push to a registry and pull on the VPS, or
- Save/load:  
  `docker save web-frontend:latest | gzip > web-frontend.tar.gz`  
  Copy to VPS, then on VPS:  
  `docker load < web-frontend.tar.gz`  
  `docker run -d -p 3000:3000 -e PORT=3000 --name web web-frontend:latest`

This uses the same Dockerfile; no standalone copy needed.
