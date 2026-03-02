import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const AUTH_COOKIE_NAME = 'auth_session';

/** Routes that do not require authentication */
const PUBLIC_PATHS = ['/login', '/register', '/forgot-password', '/auth/success', '/auth/callback'];
/** Root/landing is public so unauthenticated users can see it and go to login */
const PUBLIC_PREFIXES = ['/login', '/register', '/forgot-password', '/auth/'];

function isPublicPath(pathname: string): boolean {
  if (pathname === '/') return true;
  return PUBLIC_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasAuthCookie = request.cookies.get(AUTH_COOKIE_NAME)?.value != null;

  if (isPublicPath(pathname)) {
    if (hasAuthCookie && (pathname.startsWith('/login') || pathname.startsWith('/register'))) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    return NextResponse.next();
  }

  if (!hasAuthCookie) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
