# Authentication Process Documentation

## Overview

This application uses **Supabase Auth** as the identity provider. All authentication credentials (passwords, tokens, email verification) are managed by Supabase in the `auth` schema. The application only stores user profile information in the `public.users` table, which references Supabase's `auth.users` table via foreign key.

### Key Principles

- ✅ **Passwords**: Stored only in Supabase `auth.users` table (managed by Supabase)
- ✅ **Email Verification**: Handled by Supabase Auth
- ✅ **Tokens**: Supabase JWT tokens (access_token, refresh_token)
- ✅ **User Profile**: Stored in `public.users` with `id` matching `auth.users(id)`
- ❌ **DO NOT**: Store passwords, duplicate auth tables, or manage auth credentials manually

---

## Email/Password Flow

### Signup Flow

> **Temporary:** Email verification is disabled. New users are auto-confirmed and profile is created on signup. TODO: Re-enable in `auth.service.ts` (see `docs/AUTH_AUDIT.md`).

1. **Client** → `POST /api/v1/auth/signup`
   - Body: `{ email, password, fullName? }`
2. **API** calls Supabase Admin API `createUser()`
   - User created in `auth.users` with `email_confirm: true` (temporarily; was `false`)
   - No verification email sent; account is active immediately
3. **API** creates profile in `public.users` and returns "Account created. You can sign in."
4. **User** → `POST /api/v1/auth/login`
   - Body: `{ email, password }`
5. **API** calls Supabase `signInWithPassword()`
   - Returns Supabase session (access_token, refresh_token)
6. **API** calls `getOrCreateProfile()`:
   - Checks if profile exists in `public.users` by `auth.uid()`
   - Creates profile if missing: `{ id: auth.uid(), email, fullName, avatar }`
   - Returns user profile + organizations
7. **API** sets cookies and returns session tokens

### Login Flow

1. **Client** → `POST /api/v1/auth/login`
   - Body: `{ email, password }`
2. **API** calls Supabase `signInWithPassword()`
   - Validates credentials against Supabase Auth
   - Returns session if email is verified
3. **API** calls `getOrCreateProfile()` to ensure profile exists
4. **API** returns user profile + organizations + session tokens

---

## Google OAuth Flow

### Initiation

1. **Client** → `GET /api/v1/auth/oauth/google`
2. **API** redirects to Supabase OAuth URL:
   ```
   {SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to={CALLBACK_URL}
   ```
3. **User** authenticates with Google
4. **Google** redirects to Supabase callback
5. **Supabase** redirects to app callback URL with `code`

### Callback Handling

1. **Supabase** → `GET /api/v1/auth/callback?code={code}&state={state}`
2. **API** calls Supabase `exchangeCodeForSession(code)`
   - Exchanges authorization code for Supabase session
3. **API** calls `getOrCreateProfile()`:
   - Checks if user exists by email
   - Creates profile if new: `{ id: auth.uid(), email, fullName, avatar }`
   - Links to existing account if email matches
4. **API** sets cookies and redirects to frontend with tokens

### Email Matching

- If OAuth email matches existing `public.users` email:
  - Link identity to existing user (Supabase handles this)
  - Return existing profile
- If new email:
  - Create new profile with `id = auth.uid()`

---

## OTP Signup Flow

### Send OTP

1. **Client** → `POST /api/v1/auth/otp-signup`
   - Body: `{ email }`
2. **API** calls Supabase `signInWithOtp({ email, shouldCreateUser: true })`
   - Supabase sends OTP email
   - Creates user in `auth.users` if doesn't exist
3. **API** returns success message

### Verify OTP

1. **Client** → `POST /api/v1/auth/verify-otp`
   - Body: `{ email, otp }`
2. **API** calls Supabase `verifyOtp({ email, token, type: 'email' })`
   - Validates OTP code
   - Returns Supabase session if valid
3. **API** calls `getOrCreateProfile()` to create/update profile
4. **API** returns user profile + organizations + session tokens

---

## Password Reset Flow

### Request Reset

1. **Client** → `POST /api/v1/auth/forgot-password`
   - Body: `{ email }`
2. **API** calls Supabase `resetPasswordForEmail(email)`
   - Supabase sends password reset email with link
   - Link points to frontend reset page
3. **API** always returns success (prevents email enumeration)

### Reset Password

1. **User** clicks reset link in email
2. **Frontend** redirects to reset password page
3. **User** enters new password
4. **Frontend** calls Supabase `updateUser({ password })` directly
   - Supabase handles password update
   - User can then login with new password

**Note**: Password reset is handled entirely by Supabase. The API does not process password updates.

---

## Database Structure

### Supabase Auth Schema (`auth.users`)

Managed by Supabase, contains:

- `id` (UUID) - Primary key, used as foreign key in `public.users`
- `email` - User email
- `encrypted_password` - Hashed password (managed by Supabase)
- `email_confirmed_at` - Email verification timestamp
- `created_at`, `updated_at` - Timestamps
- `user_metadata` - JSON metadata (full_name, avatar_url, etc.)

### Public Schema (`public.users`)

Application-managed user profiles:

```sql
CREATE TABLE "User" (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  fullName TEXT,
  avatar TEXT,
  isActive BOOLEAN DEFAULT true,
  deactivatedAt TIMESTAMP,
  createdAt TIMESTAMP DEFAULT now(),
  updatedAt TIMESTAMP DEFAULT now()
);
```

**Key Points**:

- `id` must match `auth.users(id)` (no default UUID generation)
- `email` is optional (can be synced from JWT)
- Profile created **after** email verification (on first `/auth/me` or login)
- Foreign key ensures data integrity

### Row Level Security (RLS)

RLS policies on `public.users`:

```sql
-- Users can read their own profile
CREATE POLICY "Users can read own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

-- Users can insert their own profile (on first login)
CREATE POLICY "Users can insert own profile"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = id);
```

**Service Role**: API uses `SUPABASE_SERVICE_ROLE_KEY` which bypasses RLS for admin operations.

---

## Security Architecture

### Environment Variables

**Server-side (API)**:

- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` - **NEVER expose to frontend** (bypasses RLS)
- `SUPABASE_ANON_KEY` - Public anon key (for JWKS validation)

**Client-side (Frontend)**:

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public anon key

### Token Validation

1. **JWT Structure**: Supabase issues JWT tokens with:
   - `sub` - User ID (`auth.uid()`)
   - `email` - User email
   - `email_verified` - Email verification status
   - `user_metadata` - Custom metadata

2. **Validation Process**:
   - API uses `SupabaseJwtGuard` to validate tokens
   - Validates against Supabase JWKS endpoint: `{SUPABASE_URL}/auth/v1/.well-known/jwks.json`
   - Verifies issuer: `{SUPABASE_URL}/auth/v1`
   - Extracts user payload and loads profile from `public.users`

3. **Profile Loading**:
   - After JWT validation, guard calls `getUserFromSupabaseJwt()`
   - Loads profile from `public.users` by `auth.uid()`
   - Creates profile if missing (lazy creation)
   - Attaches `user` and `organizations` to request

### Password Security

- Passwords are **never** stored in application database
- Supabase handles password hashing (bcrypt)
- Password reset handled entirely by Supabase
- API never receives or stores plaintext passwords

---

## Token Handling

### Access Token

- **Type**: Supabase JWT
- **Lifetime**: 1 hour (default)
- **Storage**: HTTP-only cookie (`access_token`) or Bearer header
- **Validation**: Via JWKS endpoint (public key)

### Refresh Token

- **Type**: Supabase refresh token
- **Lifetime**: 30 days (default)
- **Storage**: HTTP-only cookie (`refresh_token`)
- **Usage**: Call `POST /api/v1/auth/refresh` to get new access token

### Token Refresh Flow

1. **Client** → `POST /api/v1/auth/refresh`
   - Sends `refresh_token` cookie
2. **API** calls Supabase `refreshSession({ refresh_token })`
3. **API** returns new `access_token` and `refresh_token`
4. **API** updates cookies

### Logout

1. **Client** → `POST /api/v1/auth/logout`
2. **API** clears `access_token` and `refresh_token` cookies
3. **Frontend** should call Supabase `signOut()` to invalidate session

---

## RLS Policies

### Policy Definitions

```sql
-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Users can select their own profile
CREATE POLICY "select_own_profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

-- Users can insert their own profile
CREATE POLICY "insert_own_profile"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "update_own_profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
```

### Service Role Bypass

When API uses `SUPABASE_SERVICE_ROLE_KEY`:

- Bypasses all RLS policies
- Can read/write any user profile
- Used for admin operations (user management, profile creation)

**Security Note**: Service role key must **never** be exposed to frontend or client-side code.

---

## API Endpoints Summary

| Method | Endpoint                       | Description                 | Auth Required |
| ------ | ------------------------------ | --------------------------- | ------------- |
| POST   | `/api/v1/auth/signup`          | Sign up with email/password | No            |
| POST   | `/api/v1/auth/login`           | Login with email/password   | No            |
| POST   | `/api/v1/auth/otp-signup`      | Send OTP for signup/login   | No            |
| POST   | `/api/v1/auth/verify-otp`      | Verify OTP and sign in      | No            |
| POST   | `/api/v1/auth/forgot-password` | Request password reset      | No            |
| GET    | `/api/v1/auth/oauth/google`    | Initiate Google OAuth       | No            |
| GET    | `/api/v1/auth/callback`        | OAuth callback handler      | No            |
| POST   | `/api/v1/auth/refresh`         | Refresh access token        | Refresh token |
| POST   | `/api/v1/auth/logout`          | Logout and clear cookies    | No            |
| GET    | `/api/v1/auth/me`              | Get current user profile    | Supabase JWT  |

### Request/Response Examples

#### Signup

**Request**:

```json
POST /api/v1/auth/signup
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "fullName": "John Doe"
}
```

**Response** (201):

```json
{
  "user": {
    "id": "uuid-from-supabase",
    "email": "user@example.com",
    "emailConfirmed": false
  },
  "message": "Please check your email to verify your account"
}
```

#### Login

**Request**:

```json
POST /api/v1/auth/login
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response** (200):

```json
{
  "user": {
    "id": "uuid-from-supabase",
    "email": "user@example.com",
    "fullName": "John Doe",
    "avatar": null
  },
  "organizations": [{ "id": "org-uuid", "role": "ADMIN" }],
  "accessToken": "supabase-jwt-token",
  "refreshToken": "supabase-refresh-token"
}
```

#### Get Current User

**Request**:

```http
GET /api/v1/auth/me
Authorization: Bearer {supabase-access-token}
```

**Response** (200):

```json
{
  "user": {
    "id": "uuid-from-supabase",
    "email": "user@example.com",
    "fullName": "John Doe",
    "avatar": null,
    "isActive": true
  },
  "organizations": [{ "id": "org-uuid", "role": "ADMIN" }]
}
```

---

## Error Handling

### Common Errors

| Status | Error                       | Description                   |
| ------ | --------------------------- | ----------------------------- |
| 400    | `Email already registered`  | Email exists in Supabase      |
| 400    | `Invalid or expired OTP`    | OTP verification failed       |
| 401    | `Invalid email or password` | Login credentials incorrect   |
| 401    | `Please verify your email`  | Email not confirmed           |
| 401    | `Invalid Supabase token`    | JWT validation failed         |
| 500    | `Supabase not configured`   | Missing environment variables |

### Security Best Practices

1. **Email Enumeration Prevention**: `forgot-password` always returns success
2. **Token Validation**: All protected routes validate Supabase JWT via JWKS
3. **Password Storage**: Never store passwords in application database
4. **Service Role**: Never expose `SUPABASE_SERVICE_ROLE_KEY` to frontend
5. **RLS**: Enable Row Level Security on `public.users` table
6. **HTTPS**: Always use HTTPS in production for token transmission

---

## Migration Notes

### From Legacy Auth

If migrating from app-managed auth:

1. **User IDs**: Existing users need to be migrated to use Supabase `auth.uid()`
2. **Sessions**: Legacy app sessions should be invalidated
3. **OTP**: App-managed OTP replaced by Supabase OTP
4. **Tokens**: App-issued JWT replaced by Supabase JWT

### Profile Creation Strategy

- **Lazy Creation**: Profile created on first authenticated request (`/auth/me` or login)
- **Email Verification**: Profile only created after email is verified (enforced by Supabase)
- **OAuth**: Profile created immediately after OAuth callback

---

## Troubleshooting

### Verification or password reset email not received

Supabase sends confirmation and password-reset emails; the API does not. If users do not receive them:

1. **Check spam and promotions** – Supabase’s default sender often lands there.
2. **Supabase Dashboard → Authentication → Providers → Email**
   - Ensure **“Confirm email”** is enabled so confirmation emails are sent.
3. **Supabase Dashboard → Project Settings → Auth → SMTP**
   - By default Supabase uses its own sender (rate limits, more likely to be spam).
   - For reliable delivery, configure **Custom SMTP** (e.g. Resend, SendGrid, AWS SES) and set:
     - Sender email and name
     - Host, port, user, password
   - Save and test; new signups and password resets will use this.
4. **Rate limits** – Free tier has limits; wait a few minutes and retry or use custom SMTP.
5. **Temporary workaround** – In Supabase Dashboard → Authentication → Users, open the user and use **“Send email confirmation”** to resend, or **“Confirm user”** to mark email confirmed without the link (dev only).

### Profile Not Created

- Check if email is verified in Supabase dashboard
- Verify `getOrCreateProfile()` is called after authentication
- Check RLS policies allow insert for `auth.uid()`

### Token Validation Fails

- Verify `SUPABASE_URL` and `SUPABASE_ANON_KEY` are set
- Check JWKS endpoint is accessible: `{SUPABASE_URL}/auth/v1/.well-known/jwks.json`
- Ensure token issuer matches: `{SUPABASE_URL}/auth/v1`

### OAuth Callback Fails

- Verify callback URL matches Supabase OAuth configuration
- Check `redirect_uri` parameter matches exactly
- Ensure Google OAuth is enabled in Supabase dashboard

---

## References

- [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)
- [Supabase JWT Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase OAuth Setup](https://supabase.com/docs/guides/auth/social-login)
