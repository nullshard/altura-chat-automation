# Exposing the app for client preview (ngrok or Cloudflare Tunnel)

Your app has two parts:

- **Web (Next.js)** – usually on `http://localhost:3000`
- **API (NestJS)** – usually on `http://localhost:4000`

The client’s browser must reach both. Use **two tunnels** (one for web, one for API) and point the frontend at the API tunnel URL.

---

## Option 1: ngrok

### Free tier: 1 agent session (one process, two tunnels)

The free tier allows **only 1 ngrok agent** at a time. Use the project config file so a **single** ngrok process exposes both web and API.

**1. Install ngrok** (if needed): https://ngrok.com/download or `choco install ngrok` (Windows).

**2. Start your app** (from repo root):

```bash
pnpm run dev
```

**3. Start both tunnels in one go** (from repo root):

```bash
ngrok start --all --config=ngrok.yml
```

If ngrok says "authentication failed" or asks for a config, add your authtoken to `ngrok.yml` under `agent:` (get it from https://dashboard.ngrok.com/get-started/your-authtoken):

```yaml
version: 3
agent:
  authtoken: YOUR_TOKEN
endpoints:
  - name: web
    upstream:
      url: http://localhost:3000
  - name: api
    upstream:
      url: http://localhost:4000
```

Note the **two URLs** in the ngrok terminal (one for `web`, one for `api`), e.g. `https://abc123.ngrok-free.app` (api) and `https://def456.ngrok-free.app` (web).

**4. Point the frontend at the API tunnel**

The web app must call the **API** tunnel URL. Set it when starting the web app (use the **api** URL from the ngrok output, not the web one):

**Windows (PowerShell):**

```powershell
$env:NEXT_PUBLIC_API_URL="https://YOUR-API-TUNNEL-HOST.ngrok-free.app/api/v1"
pnpm run web
```

Replace `YOUR-API-TUNNEL-HOST` with the host of the **api** endpoint (e.g. `abc123.ngrok-free.app`), and keep `/api/v1` at the end.

If you already ran `pnpm run dev`, stop it and run **web** again with this env set (or set the variable first and run `pnpm run dev` again).

**5. CORS**  
In `apps/api`, set `CORS_ORIGINS` to your **web** tunnel URL (the one the client will open), then restart the API.

**6. Share with the client**  
Send them the **web** tunnel URL (e.g. `https://def456.ngrok-free.app`). They open it in the browser; the app will call your API via the API tunnel.

### Quick recap (ngrok free tier – single agent)

| Step            | What                                                           |
| --------------- | -------------------------------------------------------------- |
| Tunnels         | `ngrok start --all --config=ngrok.yml` (one process, two URLs) |
| API URL         | Use the **api** endpoint URL from the ngrok UI                 |
| Env for web     | `NEXT_PUBLIC_API_URL=https://<api-endpoint-host>/api/v1`       |
| CORS            | `CORS_ORIGINS=https://<web-endpoint-host>` in API              |
| Link for client | The **web** tunnel URL                                         |

---

## Option 2: Cloudflare Tunnel (cloudflared)

### 1. Install cloudflared

- Download: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/
- Or: `winget install Cloudflare.cloudflared` (Windows)

### 2. Start your app locally

Same as ngrok: `pnpm run dev` (or separate `pnpm run api` and `pnpm run web`).

### 3. Start two tunnels

**Terminal A – API (port 4000):**

```bash
cloudflared tunnel --url http://localhost:4000
```

Copy the `*.trycloudflare.com` URL (e.g. `https://xyz.trycloudflare.com`).

**Terminal B – Web (port 3000):**

```bash
cloudflared tunnel --url http://localhost:3000
```

Copy the `*.trycloudflare.com` URL (e.g. `https://abc.trycloudflare.com`).

### 4. Point the frontend at the API tunnel

**Windows (PowerShell):**

```powershell
$env:NEXT_PUBLIC_API_URL="https://YOUR-API-TUNNEL-URL.trycloudflare.com/api/v1"
pnpm run web
```

Replace `YOUR-API-TUNNEL-URL` with the **API** tunnel host from Terminal A (e.g. `xyz.trycloudflare.com`).

### 5. Share with the client

Give the client the **Web** tunnel URL from Terminal B (e.g. `https://abc.trycloudflare.com`).

---

## CORS (required for tunnels)

The API only allows `localhost` by default. When the client opens the app via the **web** tunnel URL, the browser sends that URL as `Origin`, and the API must allow it.

**Option A – env (recommended)**  
In `apps/api`, set `CORS_ORIGINS` to your **web** tunnel URL (the one the client opens). You can add multiple origins separated by commas.

Example in `apps/api/.env` or `apps/api/.env.local`:

```env
# Use your actual web tunnel URL (ngrok or trycloudflare.com)
CORS_ORIGINS=https://def456.ngrok-free.app,https://abc.trycloudflare.com
```

Or allow any origin for a quick demo (less secure):

```env
CORS_ORIGINS=*
```

Restart the API after changing this.

---

## Checklist

1. [ ] API running (port 4000)
2. [ ] Web running (port 3000) **with** `NEXT_PUBLIC_API_URL` set to the **API** tunnel URL + `/api/v1`
3. [ ] API tunnel running and URL noted
4. [ ] Web tunnel running and URL noted
5. [ ] Client opens the **web** tunnel URL only
