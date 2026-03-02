import { cookies } from 'next/headers';

const ACCESS_TOKEN_COOKIE = 'access_token';
const REFRESH_TOKEN_COOKIE = 'refresh_token';

// Cookie options
const getCookieOptions = (isRefresh = false) => {
  const isProduction = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProduction,
    // Lax is generally safe for auth, Strict can be too aggressive for redirects
    sameSite: 'lax' as const,
    path: '/',
    // Access token: 15 minutes, Refresh token: 30 days
    maxAge: isRefresh ? 30 * 24 * 60 * 60 : 15 * 60,
  };
};

export async function setAuthCookies(accessToken: string, refreshToken: string) {
  const cookieStore = await cookies();

  // Set Access Token
  cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, getCookieOptions(false));

  // Set Refresh Token
  cookieStore.set(REFRESH_TOKEN_COOKIE, refreshToken, getCookieOptions(true));
}

export async function clearAuthCookies() {
  const cookieStore = await cookies();

  // Delete Access Token
  cookieStore.delete(ACCESS_TOKEN_COOKIE);

  // Delete Refresh Token
  cookieStore.delete(REFRESH_TOKEN_COOKIE);
}

export async function getRefreshToken() {
  const cookieStore = await cookies();
  return cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;
}

export async function getAccessToken() {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
}
