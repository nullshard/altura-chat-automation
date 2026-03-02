import { axiosClient } from './axiosClient';
import type {
  LoginRequest,
  SignupRequest,
  OtpSignupRequest,
  VerifyOtpRequest,
  ForgotPasswordRequest,
  AuthResponse,
  MeResponse,
  SignupResponse,
  OtpSignupResponse,
  ForgotPasswordResponse,
} from '@altura/shared-types';

export const authApi = {
  /** Login with email and password */
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const res = await axiosClient.post<AuthResponse>('/auth/login', data);
    return res.data;
  },

  /** Sign up with email and password (email verification required) */
  signup: async (data: SignupRequest): Promise<SignupResponse> => {
    const res = await axiosClient.post<SignupResponse>('/auth/signup', data);
    return res.data;
  },

  /** Send OTP to email for passwordless sign-in */
  otpSignup: async (data: OtpSignupRequest): Promise<OtpSignupResponse> => {
    const res = await axiosClient.post<OtpSignupResponse>('/auth/otp-signup', data);
    return res.data;
  },

  /** Verify OTP and sign in */
  verifyOtp: async (data: VerifyOtpRequest): Promise<AuthResponse> => {
    const res = await axiosClient.post<AuthResponse>('/auth/verify-otp', data);
    return res.data;
  },

  /** Request password reset email */
  forgotPassword: async (data: ForgotPasswordRequest): Promise<ForgotPasswordResponse> => {
    const res = await axiosClient.post<ForgotPasswordResponse>('/auth/forgot-password', data);
    return res.data;
  },

  /** Refresh access token (uses httpOnly cookies) */
  refreshToken: async (): Promise<void> => {
    await axiosClient.post('/auth/refresh');
  },

  /** Get current user (requires auth) */
  getMe: async (): Promise<MeResponse> => {
    const res = await axiosClient.get<MeResponse>('/auth/me');
    return res.data;
  },

  /** Logout and clear auth cookies */
  logout: async (): Promise<void> => {
    await axiosClient.post('/auth/logout');
  },
};
