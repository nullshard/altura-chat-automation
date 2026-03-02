import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { AuthRepository } from './auth.repository';
import { DrizzleService } from '../drizzle/drizzle.service';
import { organizationMember } from '@repo/drizzle';
import { eq } from 'drizzle-orm';

export interface SupabaseUserPayload {
  sub: string; // auth.uid()
  email?: string;
  email_verified?: boolean;
  [key: string]: any;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly db: DrizzleService
  ) {}

  /**
   * Get or create user profile in public.users
   * Called after successful Supabase authentication
   */
  async getOrCreateProfile(authId: string, email?: string, fullName?: string, avatar?: string) {
    // Check if profile exists
    let profile = await this.authRepository.findProfileByAuthId(authId);

    if (!profile) {
      // Create profile if it doesn't exist
      profile = await this.authRepository.createProfile({
        id: authId,
        email,
        fullName,
        avatar,
      });
    } else {
      // Update profile if email/fullName/avatar provided and different
      const updates: { email?: string; name?: string } = {};
      if (email && profile.email !== email) updates.email = email;
      if (fullName && profile.fullName !== fullName) updates.name = fullName;

      if (Object.keys(updates).length > 0) {
        profile = await this.authRepository.updateProfile(authId, {
          email: updates.email,
          fullName: updates.name,
        });
      }
    }

    return profile;
  }

  /**
   * Sign up with email and password using Supabase
   * TODO: Re-enable email verification - set email_confirm: false, create profile only after verification, return "check your email" message
   */
  async signUpEmailPassword(email: string, password: string, fullName?: string) {
    const supabase = this.authRepository.getSupabaseAdmin();

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      // TODO: Re-enable email verification - use false to require confirmation email
      email_confirm: true, // Temporarily disabled: auto-confirm so user can sign in without email verification
      user_metadata: {
        full_name: fullName,
      },
    });

    if (error) {
      if (error.message.includes('already registered')) {
        throw new BadRequestException('Email already registered');
      }
      throw new BadRequestException(`Signup failed: ${error.message}`);
    }

    if (!data.user) {
      throw new InternalServerErrorException('User creation failed');
    }

    // Create profile immediately when email verification is disabled
    await this.getOrCreateProfile(
      data.user.id,
      data.user.email,
      fullName ?? data.user.user_metadata?.full_name,
      data.user.user_metadata?.avatar_url
    );

    return {
      user: {
        id: data.user.id,
        email: data.user.email,
        emailConfirmed: true,
      },
      message: 'Account created. You can sign in.',
    };
  }

  /**
   * Sign in with email and password using Supabase
   */
  async signInEmailPassword(email: string, password: string) {
    const supabase = this.authRepository.getSupabaseAdmin();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      if (error.message.includes('Invalid login credentials')) {
        throw new UnauthorizedException('Invalid email or password');
      }
      // TODO: Re-enable email verification - uncomment to block unconfirmed users from logging in
      // if (error.message.includes('Email not confirmed')) {
      //   throw new BadRequestException('Please verify your email before signing in');
      // }
      throw new UnauthorizedException(`Login failed: ${error.message}`);
    }

    if (!data.user || !data.session) {
      throw new InternalServerErrorException('Login failed');
    }

    // Get or create profile
    const profile = await this.getOrCreateProfile(
      data.user.id,
      data.user.email,
      data.user.user_metadata?.full_name,
      data.user.user_metadata?.avatar_url
    );

    // Get organizations
    const memberships = await this.getUserOrganizations(data.user.id);

    return {
      user: {
        id: profile.id,
        email: profile.email,
        fullName: profile.fullName ?? null,
        avatar: null,
      },
      organizations: memberships,
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at,
      },
    };
  }

  /**
   * Send OTP for signup/login using Supabase
   */
  async sendOtp(email: string) {
    const supabase = this.authRepository.getSupabaseAdmin();

    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true, // Create user if doesn't exist
      },
    });

    if (error) {
      throw new BadRequestException(`Failed to send OTP: ${error.message}`);
    }

    return {
      message: 'OTP sent to your email',
      email,
    };
  }

  /**
   * Verify OTP and sign in
   */
  async verifyOtpAndSignIn(email: string, token: string) {
    const supabase = this.authRepository.getSupabaseAdmin();

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'email',
    });

    if (error) {
      if (error.message.includes('Invalid token')) {
        throw new BadRequestException('Invalid or expired OTP');
      }
      throw new BadRequestException(`OTP verification failed: ${error.message}`);
    }

    if (!data.user || !data.session) {
      throw new InternalServerErrorException('OTP verification failed');
    }

    // Get or create profile
    const profile = await this.getOrCreateProfile(
      data.user.id,
      data.user.email,
      data.user.user_metadata?.full_name,
      data.user.user_metadata?.avatar_url
    );

    // Get organizations
    const memberships = await this.getUserOrganizations(data.user.id);

    return {
      user: {
        id: profile.id,
        email: profile.email,
        fullName: profile.fullName ?? null,
        avatar: null,
      },
      organizations: memberships,
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at,
      },
    };
  }

  /**
   * Send password reset email using Supabase
   */
  async forgotPassword(email: string) {
    const supabase = this.authRepository.getSupabaseAdmin();

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:3000'}/auth/reset-password`,
    });

    if (error) {
      // Don't reveal if email exists or not (security best practice)
      // Still return success message
      console.error('Password reset error:', error);
    }

    // Always return success to prevent email enumeration
    return {
      message: 'If an account exists with this email, a password reset link has been sent',
    };
  }

  /**
   * Get user profile and organizations from Supabase JWT payload
   */
  async getUserFromSupabaseJwt(supabaseUser: SupabaseUserPayload) {
    const authId = supabaseUser.sub;
    if (!authId) {
      throw new UnauthorizedException('Invalid Supabase token: missing user ID');
    }

    // Get or create profile
    const profile = await this.getOrCreateProfile(
      authId,
      supabaseUser.email,
      supabaseUser.user_metadata?.full_name,
      supabaseUser.user_metadata?.avatar_url
    );

    // Get organizations
    const memberships = await this.getUserOrganizations(authId);
    const firstOrg = memberships[0];

    return {
      user: {
        id: profile.id,
        email: profile.email,
        fullName: profile.fullName ?? null,
        avatar: null,
        isActive: profile.isActive,
        organizationId: firstOrg?.id ?? null,
        role: firstOrg?.role ?? null,
      },
      organizations: memberships,
    };
  }

  /**
   * Get user organizations
   */
  private async getUserOrganizations(userId: string) {
    const memberships = await this.db.db
      .select()
      .from(organizationMember)
      .where(eq(organizationMember.userId, userId))
      .orderBy(organizationMember.assignedAt);

    return memberships.map((m) => ({
      id: m.organizationId,
      role: m.role,
    }));
  }

  /**
   * Handle OAuth callback - exchange code for session
   */
  async handleOAuthCallback(code: string, redirectUri: string) {
    const supabase = this.authRepository.getSupabaseAdmin();

    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      throw new BadRequestException(`OAuth callback failed: ${error.message}`);
    }

    if (!data.user || !data.session) {
      throw new InternalServerErrorException('OAuth callback failed');
    }

    // Get or create profile (link by email if existing user)
    const existingProfile = await this.authRepository.findProfileByEmail(data.user.email || '');
    if (existingProfile && existingProfile.id !== data.user.id) {
      // Email matches existing user - this shouldn't happen with Supabase,
      // but handle gracefully
      throw new BadRequestException('Account with this email already exists');
    }

    const profile = await this.getOrCreateProfile(
      data.user.id,
      data.user.email,
      data.user.user_metadata?.full_name,
      data.user.user_metadata?.avatar_url
    );

    // Get organizations
    const memberships = await this.getUserOrganizations(data.user.id);

    return {
      user: {
        id: profile.id,
        email: profile.email,
        fullName: profile.fullName ?? null,
        avatar: null,
      },
      organizations: memberships,
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at,
      },
    };
  }

  /**
   * Refresh Supabase session
   */
  async refreshSupabaseSession(refreshToken: string) {
    const supabase = this.authRepository.getSupabaseAdmin();

    const { data, error } = await supabase.auth.refreshSession({
      refresh_token: refreshToken,
    });

    if (error) {
      throw new UnauthorizedException(`Token refresh failed: ${error.message}`);
    }

    if (!data.session) {
      throw new UnauthorizedException('Token refresh failed');
    }

    return {
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
      expires_at: data.session.expires_at,
    };
  }

  /**
   * Sign out from Supabase
   */
  async signOut(accessToken: string) {
    const supabase = this.authRepository.getSupabaseAdmin();

    // Note: Supabase admin client doesn't have signOut method
    // The client should handle sign out on frontend
    // This is mainly for logging/audit purposes
    return {
      message: 'Signed out successfully',
    };
  }
}
