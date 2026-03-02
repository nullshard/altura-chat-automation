/**
 * Same-origin auth cookie for middleware.
 * API auth uses httpOnly cookies on the API domain; middleware runs on the app domain
 * and cannot read those. We set this cookie on the app origin when login succeeds
 * so middleware can protect routes.
 */

const AUTH_COOKIE_NAME = 'auth_session';
const MAX_AGE_DAYS = 1;

export function setAuthCookie(): void {
  if (typeof document === 'undefined') return;
  const maxAge = MAX_AGE_DAYS * 24 * 60 * 60;
  document.cookie = `${AUTH_COOKIE_NAME}=1; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function clearAuthCookie(): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0`;
}

export const AUTH_COOKIE_NAME_EXPORT = AUTH_COOKIE_NAME;
