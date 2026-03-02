'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { setAuthCookie } from '@/lib/auth-cookie';

/**
 * Handles OAuth success redirect from backend.
 * Backend sets httpOnly cookies and redirects here with tokens in URL.
 * Set same-origin auth cookie so middleware allows protected routes, then redirect.
 */
export default function AuthSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    setAuthCookie();
    router.replace('/dashboard');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-semibold mb-2">Login successful</h2>
        <p className="text-gray-500">Redirecting...</p>
      </div>
    </div>
  );
}
