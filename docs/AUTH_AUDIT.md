# Auth System Audit

**Date:** 2026-02-20  
**Scope:** Supabase-based auth in `apps/api` (signup, login, OTP, OAuth, guards, profile).

---

## Summary

- **Provider:** Supabase Auth (passwords, tokens, email in `auth.users`). App stores profile only in `public.users`.
- **Email verification:** Temporarily **disabled**. New signups are auto-confirmed; profile is created on signup; login is allowed without confirmation. TODOs added to re-enable.

---

## Components Audited

| Component               | Role                                                                                                           |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| `auth.service.ts`       | Signup, login, OTP, forgot-password, OAuth callback, refresh, getOrCreateProfile, getUserFromSupabaseJwt       |
| `auth.controller.ts`    | Routes for signup, login, otp-signup, verify-otp, forgot-password, oauth/google, callback, refresh, logout, me |
| `auth.repository.ts`    | Supabase admin client, profile CRUD (findByAuthId, create, update, findByEmail)                                |
| `supabase-jwt.guard.ts` | Validates Supabase JWT via JWKS, loads user + organizations into request                                       |
| `auth.dto.ts`           | SignupDto, LoginDto, OtpSignupDto, VerifyOtpDto, ForgotPasswordDto                                             |

---

## Where Email Verification Was Enforced

1. **Signup** – `auth.service.ts` → `signUpEmailPassword()`
   - **Before:** `email_confirm: false` (Supabase sends verification email); no profile until verified.
   - **Now:** `email_confirm: true`; profile created immediately; response says "Account created. You can sign in."
   - **TODO:** Set `email_confirm: false`, stop creating profile on signup, return "Please check your email to verify your account."

2. **Login** – `auth.service.ts` → `signInEmailPassword()`
   - **Before:** If Supabase returned "Email not confirmed", API returned 400 "Please verify your email before signing in."
   - **Now:** That check is commented out so unconfirmed users can sign in.
   - **TODO:** Uncomment the "Email not confirmed" block to enforce verification again.

---

## TODOs to Re-enable Email Verification

1. **`apps/api/src/auth/auth.service.ts`**
   - In `signUpEmailPassword()`: set `email_confirm: false`.
   - Remove the immediate `getOrCreateProfile()` call after `createUser()`; create profile only after verification (e.g. on first successful login or `/auth/me`).
   - Return `emailConfirmed: false` and message `"Please check your email to verify your account"`.
   - In `signInEmailPassword()`: uncomment the `if (error.message.includes('Email not confirmed'))` block.

2. **`apps/api/src/auth/auth.controller.ts`**
   - Restore signup description and 201 response text to mention email verification.

3. **`documents/Auth Process.md`**
   - Remove the "Temporary" note and restore the original signup flow (verification email → click link → then login).

---

## Other Notes

- **Guards:** Protected routes use `SupabaseJwtGuard`; no app-level "email verified" check beyond Supabase’s JWT (Supabase does not issue session for sign-in until confirmed when `email_confirm` is enforced).
- **Profile:** Created in `getOrCreateProfile()` from Supabase JWT or after login; `public.users` has `id`, `email`, `fullName`, `avatar`, etc.
- **Env:** `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (admin), `SUPABASE_ANON_KEY` (JWKS) must be set.
