import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/lib/api/auth';
import { authKeys } from './auth.keys';
import { setAuthCookie, clearAuthCookie } from '@/lib/auth-cookie';
import type {
  LoginRequest,
  SignupRequest,
  OtpSignupRequest,
  VerifyOtpRequest,
  ForgotPasswordRequest,
} from '@altura/shared-types';

export function useLogin() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: LoginRequest) => authApi.login(payload),
    onSuccess: (data) => {
      setAuthCookie();
      // Populate cache from login response so we don't refetch /auth/me immediately
      // (cookies can be missed on the very next request; reload works because cookies are then set)
      qc.setQueryData(authKeys.me(), { user: data.user, organizations: data.organizations ?? [] });
    },
  });
}

export function useSignup() {
  return useMutation({
    mutationFn: (payload: SignupRequest) => authApi.signup(payload),
  });
}

export function useOtpSignup() {
  return useMutation({
    mutationFn: (payload: OtpSignupRequest) => authApi.otpSignup(payload),
  });
}

export function useVerifyOtp() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: VerifyOtpRequest) => authApi.verifyOtp(payload),
    onSuccess: (data) => {
      setAuthCookie();
      qc.setQueryData(authKeys.me(), { user: data.user, organizations: data.organizations ?? [] });
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (payload: ForgotPasswordRequest) => authApi.forgotPassword(payload),
  });
}

export function useLogout() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      clearAuthCookie();
      qc.removeQueries({ queryKey: authKeys.me() });
    },
  });
}
