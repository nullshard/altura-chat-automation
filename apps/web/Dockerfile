# Build from monorepo root: docker build -f apps/web/Dockerfile .
# In Railway: set Root Directory to repo root (empty or "."), Dockerfile path to "apps/web/Dockerfile".
# Otherwise COPY . . won't include pnpm-lock.yaml and the monorepo.

FROM node:20-bookworm-slim AS builder

WORKDIR /app

# Copy repo (monorepo needed for pnpm workspaces).
COPY . .

# Install and build (needs ~4GB+ RAM; use in CI, not Railway 1GB builder).
ENV NODE_OPTIONS=--max-old-space-size=4096
RUN corepack enable pnpm \
  && pnpm install --frozen-lockfile --filter web... \
  && pnpm --filter web build

# Production image: only what's needed to run.
FROM node:20-bookworm-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy built app and runtime deps. pnpm puts hoisted deps in root node_modules.
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/web ./apps/web
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/package.json ./

WORKDIR /app/apps/web

# Next.js uses PORT from env when set (e.g. by Railway).
EXPOSE 3000
CMD ["npx", "next", "start", "-H", "0.0.0.0"]
