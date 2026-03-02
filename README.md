# Altura Chat Automations

A multi-tenant SaaS platform for AI-powered automation workflows with comprehensive data source integration, communication channels, and billing management.

## Overview

Altura Chat Automations is an enterprise-grade backend API built with NestJS that enables organizations to:

- Connect and manage multiple data sources (PostgreSQL, MySQL, Google Sheets, Excel, CSV)
- Configure communication channels (WhatsApp, Telegram, Instagram, Facebook Messenger, Email)
- Execute AI agents via n8n workflow orchestration
- Track analytics and audit logs
- Manage subscriptions and billing via Stripe

**Architecture**: Monorepo with separate frontend (Next.js) and backend (NestJS) applications, sharing a centralized Drizzle database schema.

---

## Tech Stack

### Backend

- **Framework**: NestJS (Node.js)
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT + Supabase Auth
- **Payments**: Stripe (subscriptions, invoices, webhooks)
- **Orchestration**: n8n (workflow execution)
- **API Documentation**: Swagger/OpenAPI

### Frontend

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI

### Infrastructure

- **Monorepo**: Turborepo
- **Package Manager**: pnpm
- **Testing**: Jest (unit, integration, e2e)

---

## Core Modules

### 1. Data Sources

Manage connections to external data sources with OAuth support.

**Supported Types**: PostgreSQL, MySQL, Google Sheets, Excel Online, CSV Upload

**Endpoints**:

- `GET /datasources/connectors` - List available connectors
- `POST /datasources` - Create data source
- `GET /datasources` - List organization data sources
- `PUT /datasources/:id` - Update data source
- `DELETE /datasources/:id` - Delete data source (Admin only)
- `POST /datasources/:id/test` - Test connection
- `POST /datasources/:id/upload-csv` - Upload CSV files
- `GET /datasources/oauth/:provider/authorize` - OAuth flow
- `GET /datasources/oauth/:provider/callback` - OAuth callback

### 2. Channels

Configure communication channels for agent interactions.

**Supported Providers**: WhatsApp, Telegram, Instagram, Facebook Messenger, Email (SMTP)

**Endpoints**:

- `GET /channels/providers` - List available providers
- `POST /channels` - Create channel
- `GET /channels` - List organization channels
- `PUT /channels/:id` - Update channel
- `DELETE /channels/:id` - Delete channel (Admin only)
- `POST /channels/:id/test` - Test channel connection
- `GET /channels/oauth/:provider/authorize` - OAuth flow
- `GET /channels/oauth/:provider/callback` - OAuth callback

### 3. Agents

Execute and manage AI agent workflows via n8n.

**Endpoints**:

- `POST /agents/execute` - Execute agent (Admin/Editor)
- `GET /agents/executions` - List execution history
- `GET /agents/executions/:id` - Get execution details
- `POST /agents/executions/:id/retry` - Retry failed execution
- `POST /agents/executions/:id/cancel` - Cancel running execution

### 4. Agent Configuration

Configure agent settings, data sources, and channels.

**Endpoints**:

- `POST /agents` - Create agent config
- `GET /agents` - List configured agents
- `PUT /agents/:agentType` - Update agent config
- `PATCH /agents/:agentType/toggle` - Enable/disable agent (Admin only)
- `GET /agents/:agentType` - Get agent details
- `POST /agents/:agentType/tools` - Attach tool
- `DELETE /agents/:agentType/tools/:toolId` - Detach tool

### 5. Analytics & Audit Logs

Track execution metrics and system activity.

**Analytics Endpoints**:

- `GET /analytics/summary` - Execution summary
- `GET /analytics/by-agent` - Counts by agent type
- `GET /analytics/executions-over-time` - Time-series data
- `GET /analytics/average-duration` - Duration metrics
- `GET /analytics/top-agents` - Top agents by usage
- `GET /analytics/metrics` - Comprehensive metrics

**Audit Log Endpoints** (Admin only):

- `GET /audit-logs` - List audit logs with filters
- `GET /audit-logs/:id` - Get audit log details

### 6. Admin / Users / Roles

Manage organizations, members, and permissions.

**Organization Endpoints**:

- `POST /organizations` - Create organization
- `GET /organizations` - List user's organizations
- `GET /organizations/:id` - Get organization details
- `POST /organizations/:id/members` - Add member (Admin)
- `PATCH /organizations/:id/members/:userId` - Update member role (Admin)
- `GET /organizations/:id/members` - List members
- `DELETE /organizations/:id/members/:userId` - Remove member (Admin)
- `POST /organizations/:id/members/invite` - Invite member (Admin)
- `PATCH /organizations/:id/members/:userId/deactivate` - Deactivate user (Admin)
- `PATCH /organizations/:id/members/:userId/activate` - Activate user (Admin)
- `GET /organizations/:id/members/:userId/activity` - User activity

**Role Endpoints**:

- `GET /roles` - List available roles
- `GET /roles/:role/permissions` - Get role permissions

**System Endpoints** (Admin only):

- `GET /system/health` - System health check
- `GET /system/environment` - Environment info

### 7. Billing & Subscription

Manage subscriptions, usage limits, payment methods, and invoices.

**Subscription Plans**:

- **FREE**: 100 executions/month, 1 concurrent
- **BASIC**: 1,000 executions/month, 3 concurrent - $29/month
- **PREMIUM**: 10,000 executions/month, 10 concurrent - $99/month
- **ENTERPRISE**: Unlimited executions, 50 concurrent - $299/month

**Endpoints**:

- `GET /billing/subscription` - Get current subscription (Admin)
- `GET /billing/plans` - List available plans (Admin)
- `GET /billing/usage` - Get usage and limits (Admin/Editor)
- `GET /billing/invoices` - List invoices (Admin)
- `GET /billing/invoices/:id` - Get invoice details (Admin)
- `GET /billing/invoices/:id/pdf` - Download invoice PDF (Admin)

**Webhooks**:

- `POST /webhooks/stripe` - Stripe webhook handler (excluded from Swagger)

---

## Authentication & Authorization

### JWT Authentication

- **Access Token**: 15-minute expiry, HTTP-only cookie
- **Refresh Token**: 30-day expiry, HTTP-only cookie
- **Bearer Token**: Supported for API clients

### RBAC Roles

- **ADMIN**: Full access to all resources, billing, and user management
- **EDITOR**: Can create/edit data sources, channels, agents, and execute workflows
- **VIEWER**: Read-only access to executions and analytics

### Organization Isolation

All resources are strictly scoped to organizations. Users can belong to multiple organizations with different roles per organization.

### Auth Endpoints

- `POST /auth/register` - Register with email/password
- `POST /auth/login` - Login with email/password
- `POST /auth/supabase` - Login with Supabase JWT
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout and revoke tokens
- `GET /auth/me` - Get current user
- `POST /auth/otp/registration/send` - Send registration OTP
- `POST /auth/otp/registration/verify` - Verify registration OTP
- `POST /auth/otp/forgot-password/send` - Send password reset OTP
- `POST /auth/otp/forgot-password/verify` - Verify and reset password

---

## API Documentation

### Swagger UI

Access interactive API documentation at:

```
http://localhost:4000/api/docs
```

### Authorization in Swagger

1. Click **"Authorize"** button in Swagger UI
2. Enter your JWT access token in the format: `Bearer <your_token>`
3. Click **"Authorize"** to apply to all endpoints

### Getting a Token

```bash
# Login to get access token
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'
```

---

## Environment Variables

### Authentication

```env
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRES_IN=30d
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Database

```env
DATABASE_URL=postgresql://user:password@localhost:5432/altura_db
```

### OAuth Providers

```env
# Google (Sheets, Drive)
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
GOOGLE_REDIRECT_URI=http://localhost:4000/datasources/oauth/google/callback

# Microsoft (Excel Online)
MICROSOFT_CLIENT_ID=your-client-id
MICROSOFT_CLIENT_SECRET=your-client-secret
MICROSOFT_REDIRECT_URI=http://localhost:4000/datasources/oauth/microsoft/callback

# Facebook/Instagram
FACEBOOK_APP_ID=your-app-id
FACEBOOK_APP_SECRET=your-app-secret
FACEBOOK_REDIRECT_URI=http://localhost:4000/channels/oauth/facebook-messenger/callback
```

### Stripe (Billing)

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_BASIC=price_...
STRIPE_PRICE_PREMIUM=price_...
STRIPE_PRICE_ENTERPRISE=price_...
```

### n8n (Workflow Orchestration)

```env
N8N_BASE_URL=http://localhost:5678
N8N_API_KEY=your-n8n-api-key
```

### Storage (CSV Uploads)

```env
STORAGE_TYPE=local
STORAGE_PATH=./uploads
```

---

## Running Locally

### Prerequisites

- Node.js >= 18
- pnpm (`npm i -g pnpm`)
- PostgreSQL (running locally or remote)
- n8n instance (optional for agent execution)

### Installation

```bash
# 1. Clone repository
git clone https://github.com/Altura-Group/altura-chat-automations.git
cd altura-chat-automations

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your configuration
```

### Database Setup

```bash
# Generate Drizzle migrations (optional, after schema changes)
pnpm db:generate

# Run migrations (creates tables)
pnpm db:migrate

# Or push schema directly (dev)
pnpm db:push

# Seed database (optional)
pnpm db:seed

# Open Drizzle Studio (database GUI)
pnpm db:studio
```

### Start Development Server

```bash
# Start all apps (web + api)
pnpm dev

# Or start individually
pnpm run api    # API only (port 4000)
pnpm run web    # Web only (port 3000)
```

### Access Services

- **API**: http://localhost:4000
- **Swagger Docs**: http://localhost:4000/api/docs
- **Web App**: http://localhost:3000

---

## Webhooks

### Stripe Webhooks

Configure webhook endpoint in Stripe Dashboard:

```
https://your-domain.com/webhooks/stripe
```

**Handled Events**:

- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `payment_intent.succeeded`
- `payment_intent.payment_failed`
- `invoice.created`
- `invoice.paid`
- `invoice.payment_failed`

**Security**: Webhook signature verification using `STRIPE_WEBHOOK_SECRET`

### OAuth Callbacks

OAuth providers redirect to these endpoints:

- Google Sheets: `/datasources/oauth/google/callback`
- Microsoft Excel: `/datasources/oauth/microsoft/callback`
- Instagram: `/channels/oauth/instagram/callback`
- Facebook Messenger: `/channels/oauth/facebook-messenger/callback`

**Security**: State parameter validation to prevent CSRF attacks

---

## Project Structure

```
altura-chat-automations/
├── apps/
│   ├── api/                    # NestJS backend (Port 4000)
│   │   ├── src/
│   │   │   ├── auth/          # Authentication & JWT
│   │   │   ├── users/         # User management
│   │   │   ├── organization/  # Organizations & members
│   │   │   ├── datasource/    # Data source connectors
│   │   │   ├── channel/       # Communication channels
│   │   │   ├── agent/         # Agent execution
│   │   │   ├── agent-config/  # Agent configuration
│   │   │   ├── analytics/     # Analytics & metrics
│   │   │   ├── audit-logs/    # Audit logging
│   │   │   ├── billing/       # Billing & subscriptions
│   │   │   ├── webhooks/      # Webhook handlers
│   │   │   ├── roles/         # RBAC roles
│   │   │   └── system/        # System health
│   │   └── test/              # Tests (unit/integration/e2e)
│   └── web/                   # Next.js frontend (Port 3000)
├── packages/
│   ├── drizzle/              # Database schema, client & migrations
│   ├── ui/                   # Shared UI components
│   └── shared-types/         # Shared TypeScript types
└── test/                      # Cross-app E2E tests
```

---

## Testing

```bash
# Run all tests
pnpm test

# Run specific test suites
pnpm test:unit           # Unit tests
pnpm test:integration    # Integration tests
pnpm test:e2e           # End-to-end tests

# Run tests for specific app
pnpm test --filter=api
```

---

## Database Management

| Command            | Description                                            |
| ------------------ | ------------------------------------------------------ |
| `pnpm db:generate` | Generate Drizzle migrations (run after schema changes) |
| `pnpm db:migrate`  | Run Drizzle migrations (apply to database)             |
| `pnpm db:push`     | Push schema to database (dev; no migration files)      |
| `pnpm db:seed`     | Seed database with initial data                        |
| `pnpm db:studio`   | Open Drizzle Studio (database GUI)                     |

**Workflow**:

1. Edit `packages/drizzle/src/schema.ts`
2. Run `pnpm db:generate` (creates migration in `packages/drizzle/drizzle/`) or `pnpm db:push` (dev)
3. Run `pnpm db:migrate` to apply migrations
4. Use `@repo/drizzle` (db, schema, enums) in `apps/api` or `apps/web`

---

## Notes & Limitations

### MVP Limitations

- **Billing**: Upgrade/downgrade and payment method management endpoints exist but service implementation is simplified (core usage tracking and invoice listing functional)
- **Agent Execution**: Requires n8n instance to be running and configured
- **OAuth**: Requires valid OAuth credentials for each provider
- **File Upload**: CSV files limited to 10MB per file, 10 files max

### Security Notes

- All credentials encrypted at rest using AES-256
- Platform secrets (n8n API key, OAuth client secrets) never exposed to clients
- Strict tenant isolation enforced at database query level
- Webhook signature verification required for all external webhooks
- RBAC enforced on all protected endpoints

### Phase 2 Roadmap

- Complete billing upgrade/downgrade flow with Stripe
- Payment method management UI
- Advanced analytics dashboards
- Webhook retry mechanism
- Rate limiting per plan tier
- Multi-region deployment
- Advanced agent scheduling
- Custom agent types

---

## Other Commands

```bash
# Run API only (NestJS, port 4000)
pnpm run api

# Run Web only (Next.js, port 3000)
pnpm run web

# Build for production
pnpm build

# Lint code
pnpm lint

# Clean artifacts
pnpm clean

# Type check
pnpm typecheck
```

---

## Branching Strategy

- **main** → Production-ready code
- **dev** → Active development integration branch
- **feature/** → Individual feature branches (PR into `dev`)

---

## License

MIT License

---

## Support

For issues or questions, please contact the Altura Group development team.
