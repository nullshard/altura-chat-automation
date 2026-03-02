'use client';

import React, { createContext, useContext, useEffect, useMemo, ReactNode } from 'react';
import { useMe } from '@/features/auth';

type AuthStatus = 'loading' | 'authenticated' | 'guest';

interface AuthStoreType {
  status: AuthStatus;
  isAuthenticated: boolean;
  isGuest: boolean;
}

const AuthStoreContext = createContext<AuthStoreType | undefined>(undefined);

export function AuthStoreProvider({ children }: { children: ReactNode }) {
  const { data: user, isLoading } = useMe();

  const value = useMemo<AuthStoreType>(() => {
    const status: AuthStatus = isLoading ? 'loading' : user ? 'authenticated' : 'guest';

    return {
      status,
      isAuthenticated: status === 'authenticated',
      isGuest: status === 'guest',
    };
  }, [user, isLoading]);

  return <AuthStoreContext.Provider value={value}>{children}</AuthStoreContext.Provider>;
}

export function useAuthStore() {
  const ctx = useContext(AuthStoreContext);
  if (!ctx) {
    throw new Error('useAuthStore must be used within AuthStoreProvider');
  }
  return ctx;
}
