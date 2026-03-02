import {
  Controller,
  Post,
  Body,
  Req,
  Ip,
  Get,
  Res,
  UseGuards,
  UnauthorizedException,
  Query,
  Redirect,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
  ApiCookieAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { SignupDto, LoginDto, OtpSignupDto, VerifyOtpDto, ForgotPasswordDto } from './dto/auth.dto';
import { Request, Response } from 'express';
import { SupabaseJwtGuard } from './guards/supabase-jwt.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiOperation({
    summary: 'Sign up with email and password',
    description:
      'Create a new user account with email and password. Email verification is temporarily disabled; account is active immediately (TODO: re-enable).',
  })
  @ApiBody({ type: SignupDto })
  @ApiResponse({
    status: 201,
    description: 'User account created. You can sign in (email verification temporarily disabled).',
    schema: {
      type: 'object',
      properties: {
        user: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            email: { type: 'string' },
            emailConfirmed: { type: 'boolean' },
          },
        },
        message: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Email already registered or invalid input' })
  async signup(@Body() body: SignupDto) {
    return this.authService.signUpEmailPassword(body.email, body.password, body.fullName);
  }

  @Post('login')
  @ApiOperation({
    summary: 'Login with email and password',
    description: 'Authenticate with email and password. Returns Supabase session tokens.',
  })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'Login successful',
    schema: {
      type: 'object',
      properties: {
        user: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            email: { type: 'string' },
            fullName: { type: 'string' },
            avatar: { type: 'string' },
          },
        },
        organizations: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              role: { type: 'string' },
            },
          },
        },
        session: {
          type: 'object',
          properties: {
            access_token: { type: 'string' },
            refresh_token: { type: 'string' },
            expires_at: { type: 'number' },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Invalid credentials or email not verified' })
  async login(@Body() body: LoginDto, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.signInEmailPassword(body.email, body.password);

    // Set cookies with Supabase tokens
    this.setCookies(res, result.session.access_token, result.session.refresh_token);

    return {
      user: result.user,
      organizations: result.organizations,
      accessToken: result.session.access_token,
      refreshToken: result.session.refresh_token,
    };
  }

  @Post('otp-signup')
  @ApiOperation({
    summary: 'Send OTP for signup/login',
    description: 'Send a one-time password (OTP) to the provided email address.',
  })
  @ApiBody({ type: OtpSignupDto })
  @ApiResponse({
    status: 201,
    description: 'OTP sent to email',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        email: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Failed to send OTP' })
  async otpSignup(@Body() body: OtpSignupDto) {
    return this.authService.sendOtp(body.email);
  }

  @Post('verify-otp')
  @ApiOperation({
    summary: 'Verify OTP and sign in',
    description:
      'Verify the OTP code and complete authentication. Returns Supabase session tokens.',
  })
  @ApiBody({ type: VerifyOtpDto })
  @ApiResponse({
    status: 200,
    description: 'OTP verified and user authenticated',
    schema: {
      type: 'object',
      properties: {
        user: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            email: { type: 'string' },
            fullName: { type: 'string' },
            avatar: { type: 'string' },
          },
        },
        organizations: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              role: { type: 'string' },
            },
          },
        },
        session: {
          type: 'object',
          properties: {
            access_token: { type: 'string' },
            refresh_token: { type: 'string' },
            expires_at: { type: 'number' },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Invalid or expired OTP' })
  async verifyOtp(@Body() body: VerifyOtpDto, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.verifyOtpAndSignIn(body.email, body.otp);

    // Set cookies with Supabase tokens
    this.setCookies(res, result.session.access_token, result.session.refresh_token);

    return {
      user: result.user,
      organizations: result.organizations,
      accessToken: result.session.access_token,
      refreshToken: result.session.refresh_token,
    };
  }

  @Post('forgot-password')
  @ApiOperation({
    summary: 'Request password reset',
    description:
      'Send a password reset email. Always returns success to prevent email enumeration.',
  })
  @ApiBody({ type: ForgotPasswordDto })
  @ApiResponse({
    status: 200,
    description: 'Password reset email sent (if account exists)',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string' },
      },
    },
  })
  async forgotPassword(@Body() body: ForgotPasswordDto) {
    return this.authService.forgotPassword(body.email);
  }

  @Get('oauth/google')
  @ApiOperation({
    summary: 'Initiate Google OAuth',
    description:
      'Redirects to Supabase Google OAuth provider. User will be redirected back to callback URL.',
  })
  @ApiResponse({ status: 302, description: 'Redirect to Google OAuth' })
  @Redirect()
  async oauthGoogle(@Res() res: Response) {
    const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const redirectUri = `${process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:3000'}/auth/callback`;

    if (!supabaseUrl) {
      throw new UnauthorizedException('Supabase not configured');
    }

    // Redirect to Supabase OAuth
    const oauthUrl = `${supabaseUrl}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectUri)}`;
    return { url: oauthUrl, statusCode: 302 };
  }

  @Get('callback')
  @ApiOperation({
    summary: 'OAuth callback handler',
    description:
      'Handles OAuth callback from Supabase. Exchanges code for session and redirects to frontend.',
  })
  @ApiQuery({ name: 'code', description: 'Authorization code from OAuth provider' })
  @ApiQuery({ name: 'state', required: false, description: 'State parameter for CSRF protection' })
  @ApiResponse({ status: 302, description: 'Redirect to frontend with tokens' })
  @Redirect()
  async callback(@Query('code') code: string, @Res() res: Response) {
    if (!code) {
      throw new UnauthorizedException('Missing authorization code');
    }

    const redirectUri = `${process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:3000'}/auth/callback`;
    const result = await this.authService.handleOAuthCallback(code, redirectUri);

    // Set cookies
    this.setCookies(res, result.session.access_token, result.session.refresh_token);

    // Redirect to frontend with tokens in query (or use cookies)
    const frontendUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:3000';
    return {
      url: `${frontendUrl}/auth/success?access_token=${result.session.access_token}&refresh_token=${result.session.refresh_token}`,
      statusCode: 302,
    };
  }

  @Post('refresh')
  @ApiOperation({
    summary: 'Refresh access token',
    description: 'Refresh Supabase access token using refresh token.',
  })
  @ApiCookieAuth('refresh_token')
  @ApiResponse({
    status: 200,
    description: 'Tokens refreshed',
    schema: {
      type: 'object',
      properties: {
        accessToken: { type: 'string' },
        refreshToken: { type: 'string' },
        expiresAt: { type: 'number' },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Invalid refresh token' })
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const refreshToken = req.cookies['refresh_token'];
    if (!refreshToken) {
      throw new UnauthorizedException('No refresh token');
    }

    const result = await this.authService.refreshSupabaseSession(refreshToken);

    // Update cookies
    this.setCookies(res, result.access_token, result.refresh_token);

    return {
      accessToken: result.access_token,
      refreshToken: result.refresh_token,
      expiresAt: result.expires_at,
    };
  }

  @Post('logout')
  @ApiOperation({
    summary: 'Logout',
    description: 'Sign out and clear authentication cookies.',
  })
  @ApiResponse({
    status: 200,
    description: 'Logged out successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean' },
        message: { type: 'string' },
      },
    },
  })
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    // Clear cookies
    res.clearCookie('access_token');
    res.clearCookie('refresh_token');

    return {
      success: true,
      message: 'Logged out successfully',
    };
  }

  @Get('me')
  @UseGuards(SupabaseJwtGuard)
  @ApiOperation({
    summary: 'Get current user',
    description: 'Get authenticated user profile and organizations. Requires Supabase JWT token.',
  })
  @ApiBearerAuth('access_token')
  @ApiResponse({
    status: 200,
    description: 'Current user profile',
    schema: {
      type: 'object',
      properties: {
        user: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            email: { type: 'string' },
            fullName: { type: 'string' },
            avatar: { type: 'string' },
            isActive: { type: 'boolean' },
          },
        },
        organizations: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              role: { type: 'string' },
            },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async me(@Req() req: Request) {
    return {
      user: req['user'],
      organizations: req['organizations'] || [],
    };
  }

  /**
   * Helper method to set authentication cookies
   */
  private setCookies(res: Response, accessToken: string, refreshToken: string) {
    res.cookie('access_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hour (Supabase default)
    });
    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    });
  }
}
