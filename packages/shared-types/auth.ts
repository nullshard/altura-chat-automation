export interface AuthSession {
  user: {
    id: string;
    email: string;
  };
  expires: string;
}

/** User profile from backend (auth/me, login, etc.) */
export interface User {
  id: string;
  email: string;
  name: string | null;
  avatar: string | null;
  /** Only present from /auth/me */
  isActive?: boolean;
}

/** Alias for compatibility - use name */
export type UserName = User['name'];

export interface OrganizationMember {
  id: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  name?: string;
}

/** @deprecated Use SignupRequest - backend uses signup not register */
export interface RegisterRequest extends SignupRequest {
  name?: string;
  tenantName?: string;
}

export interface OtpSignupRequest {
  email: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface AuthResponse {
  user: User;
  organizations: OrganizationMember[];
  accessToken: string;
  refreshToken: string;
}

export interface MeResponse {
  user: User;
  organizations: OrganizationMember[];
}

export interface SignupResponse {
  user: {
    id: string;
    email: string;
    emailConfirmed: boolean;
  };
  message: string;
}

export interface OtpSignupResponse {
  message: string;
  email: string;
}

export interface ForgotPasswordResponse {
  message: string;
}
