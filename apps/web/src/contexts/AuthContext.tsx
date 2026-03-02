'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import type { User, SignupRequest } from '@altura/shared-types';
import { useMe, useLogin, useSignup, useVerifyOtp, useLogout } from '@/features/auth';

interface AuthContextType {
  user: User | null | undefined;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupRequest) => Promise<void>;
  verifyOtp: (email: string, otp: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: meData, isLoading: meLoading, refetch } = useMe();
  const loginMutation = useLogin();
  const signupMutation = useSignup();
  const verifyOtpMutation = useVerifyOtp();
  const logoutMutation = useLogout();

  const user = meData?.user ?? null;
  const isLoading = meLoading;

  const login = async (email: string, password: string) => {
    await loginMutation.mutateAsync({ email, password });
  };

  const signup = async (data: SignupRequest) => {
    await signupMutation.mutateAsync(data);
  };

  const verifyOtp = async (email: string, otp: string) => {
    await verifyOtpMutation.mutateAsync({ email, otp });
  };

  const logout = async () => {
    await logoutMutation.mutateAsync();
  };

  const refreshUser = async () => {
    await refetch();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        verifyOtp,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
