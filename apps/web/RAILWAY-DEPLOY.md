# Deploying the web app to Railway

## Problem: 1 GB build limit

Railway’s Nixpacks builder often has **1 GB RAM**. A pnpm monorepo + Next.js build needs **2–4 GB+**, so the build fails with “JavaScript heap out of memory” if you build on Railway.

## Option 1: Deploy from a pre-built Docker image (recommended for 1 GB)

Build the image where you have enough RAM (e.g. GitHub Actions), then run that image on Railway.

### 1. Build and push the image

- **GitHub Actions:** On push to `main` (when `apps/web` or `packages` change), the workflow [`.github/workflows/build-web-image.yml`](../../.github/workflows/build-web-image.yml) builds the web Docker image and pushes it to GitHub Container Registry (GHCR).
- Image: `ghcr.io/<your-org>/altura-chat-automations-web:latest` (and `ghcr.io/<your-org>/altura-chat-automations-web:<sha>`).

### 2. Use the image in Railway

1. In Railway: create a **new service** (or change the existing web service).
2. Choose **“Deploy from Docker image”** (or “Image” source) instead of “Deploy from GitHub repo”.
3. Set the image to your GHCR URL, e.g.:
   - `ghcr.io/YOUR_GITHUB_ORG/altura-chat-automations-web:latest`
4. For private images: in Railway, add a **variable** or **registry credential** so it can pull from GHCR (e.g. `GHCR_TOKEN` or connect GitHub for package access).
5. Set **PORT** if needed (Next.js reads `PORT` by default).
6. Deploy. Railway will **pull and run** the image; no build step, so 1 GB is enough.

### Railway build context (if you build the Dockerfile on Railway)

If Railway builds this Dockerfile (e.g. after increasing build RAM), you must use the **repo root** as build context so `pnpm-lock.yaml` and the monorepo are included:

- **Root Directory:** leave **empty** or set to **`.`** (repository root). Do **not** set it to `apps/web`.
- **Dockerfile path:** `apps/web/Dockerfile`.

Otherwise you get: `ERR_PNPM_NO_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is absent`.

---

### Build the image manually (optional)

From the **repo root**:

```bash
docker build -f apps/web/Dockerfile -t ghcr.io/YOUR_ORG/altura-chat-automations-web:latest .
docker push ghcr.io/YOUR_ORG/altura-chat-automations-web:latest
```

Then point Railway at that image as above.

---

## Option 2: Build on Railway (needs more RAM)

If you can give the **web service** more build resources (e.g. 4–8 GB RAM) in Railway’s settings:

1. Keep **“Deploy from GitHub repo”** with **Root Directory** = `apps/web`.
2. In Nixpacks, use a larger Node heap, e.g. in `apps/web/nixpacks.toml` set:
   - `NODE_OPTIONS = "--max-old-space-size=4096"` (for 4 GB) or `8192` (for 8 GB).
3. Redeploy so the build runs with the higher limit.

With 1 GB only, Option 1 (pre-built image) is the one that works.
