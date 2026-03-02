import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { oAuthState } from '@repo/drizzle';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'crypto';
import { eq } from 'drizzle-orm';

@Injectable()
export class OAuthService {
  private readonly GOOGLE_OAUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
  private readonly GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
  private readonly MICROSOFT_OAUTH_URL =
    'https://login.microsoftonline.com/common/oauth2/v2.0/authorize';
  private readonly MICROSOFT_TOKEN_URL =
    'https://login.microsoftonline.com/common/oauth2/v2.0/token';
  private readonly FACEBOOK_OAUTH_URL = 'https://www.facebook.com/v18.0/dialog/oauth';
  private readonly FACEBOOK_TOKEN_URL = 'https://graph.facebook.com/v18.0/oauth/access_token';
  private readonly INSTAGRAM_OAUTH_URL = 'https://api.instagram.com/oauth/authorize';
  private readonly INSTAGRAM_TOKEN_URL = 'https://api.instagram.com/oauth/access_token';

  private readonly STATE_EXPIRY_MINUTES = 10;

  constructor(
    private readonly db: DrizzleService,
    private readonly configService: ConfigService
  ) {}

  async generateAuthUrl(
    provider: string,
    organizationId: string
  ): Promise<{ authUrl: string; state: string }> {
    const state = randomBytes(32).toString('hex');
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + this.STATE_EXPIRY_MINUTES);

    await this.db.db.insert(oAuthState).values({
      state,
      provider,
      organizationId,
      expiresAt,
    });

    let authUrl: string;

    if (provider === 'google-sheets') {
      const clientId = this.configService.get<string>('GOOGLE_CLIENT_ID');
      const redirectUri = this.configService.get<string>('GOOGLE_REDIRECT_URI');
      const scope = 'https://www.googleapis.com/auth/spreadsheets.readonly';
      authUrl = `${this.GOOGLE_OAUTH_URL}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${encodeURIComponent(scope)}&state=${state}&access_type=offline&prompt=consent`;
    } else if (provider === 'excel-online') {
      const clientId = this.configService.get<string>('MICROSOFT_CLIENT_ID');
      const redirectUri = this.configService.get<string>('MICROSOFT_REDIRECT_URI');
      const scope = 'Files.Read.All offline_access';
      authUrl = `${this.MICROSOFT_OAUTH_URL}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${encodeURIComponent(scope)}&state=${state}`;
    } else if (provider === 'instagram') {
      const clientId = this.configService.get<string>('INSTAGRAM_CLIENT_ID');
      const redirectUri = this.configService.get<string>('INSTAGRAM_REDIRECT_URI');
      const scope = 'instagram_basic instagram_manage_messages';
      authUrl = `${this.INSTAGRAM_OAUTH_URL}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${encodeURIComponent(scope)}&state=${state}`;
    } else if (provider === 'facebook-messenger') {
      const clientId = this.configService.get<string>('FACEBOOK_CLIENT_ID');
      const redirectUri = this.configService.get<string>('FACEBOOK_REDIRECT_URI');
      const scope = 'pages_messaging pages_manage_metadata';
      authUrl = `${this.FACEBOOK_OAUTH_URL}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${encodeURIComponent(scope)}&state=${state}`;
    } else {
      throw new BadRequestException(`Unsupported OAuth provider: ${provider}`);
    }

    return { authUrl, state };
  }

  async handleCallback(
    provider: string,
    code: string,
    state: string
  ): Promise<{ organizationId: string; tokens: any }> {
    const organizationId = await this.validateState(state);

    let tokens: any;
    if (provider === 'google-sheets') {
      tokens = await this.exchangeGoogleCode(code);
    } else if (provider === 'excel-online') {
      tokens = await this.exchangeMicrosoftCode(code);
    } else if (provider === 'instagram') {
      tokens = await this.exchangeInstagramCode(code);
    } else if (provider === 'facebook-messenger') {
      tokens = await this.exchangeFacebookCode(code);
    } else {
      throw new BadRequestException(`Unsupported OAuth provider: ${provider}`);
    }

    await this.db.db.delete(oAuthState).where(eq(oAuthState.state, state));

    return { organizationId, tokens };
  }

  async validateState(state: string): Promise<string> {
    const [oauthState] = await this.db.db
      .select()
      .from(oAuthState)
      .where(eq(oAuthState.state, state));

    if (!oauthState) {
      throw new UnauthorizedException('Invalid or expired OAuth state');
    }

    if (new Date() > oauthState.expiresAt) {
      await this.db.db.delete(oAuthState).where(eq(oAuthState.state, state));
      throw new UnauthorizedException('OAuth state has expired');
    }

    return oauthState.organizationId;
  }

  async refreshToken(provider: string, refreshToken: string): Promise<any> {
    if (provider === 'google-sheets') return this.refreshGoogleToken(refreshToken);
    if (provider === 'excel-online') return this.refreshMicrosoftToken(refreshToken);
    if (provider === 'instagram') return this.refreshInstagramToken(refreshToken);
    if (provider === 'facebook-messenger') return this.refreshFacebookToken(refreshToken);
    throw new BadRequestException(`Unsupported OAuth provider: ${provider}`);
  }

  private async exchangeGoogleCode(code: string): Promise<any> {
    const clientId = this.configService.get<string>('GOOGLE_CLIENT_ID');
    const clientSecret = this.configService.get<string>('GOOGLE_CLIENT_SECRET');
    const redirectUri = this.configService.get<string>('GOOGLE_REDIRECT_URI');
    const response = await fetch(this.GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId!,
        client_secret: clientSecret!,
        redirect_uri: redirectUri!,
        grant_type: 'authorization_code',
      }),
    });
    if (!response.ok) throw new BadRequestException('Failed to exchange Google authorization code');
    return response.json();
  }

  private async exchangeMicrosoftCode(code: string): Promise<any> {
    const clientId = this.configService.get<string>('MICROSOFT_CLIENT_ID');
    const clientSecret = this.configService.get<string>('MICROSOFT_CLIENT_SECRET');
    const redirectUri = this.configService.get<string>('MICROSOFT_REDIRECT_URI');
    const response = await fetch(this.MICROSOFT_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId!,
        client_secret: clientSecret!,
        redirect_uri: redirectUri!,
        grant_type: 'authorization_code',
      }),
    });
    if (!response.ok)
      throw new BadRequestException('Failed to exchange Microsoft authorization code');
    return response.json();
  }

  private async refreshGoogleToken(refreshToken: string): Promise<any> {
    const clientId = this.configService.get<string>('GOOGLE_CLIENT_ID');
    const clientSecret = this.configService.get<string>('GOOGLE_CLIENT_SECRET');
    const response = await fetch(this.GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        refresh_token: refreshToken,
        client_id: clientId!,
        client_secret: clientSecret!,
        grant_type: 'refresh_token',
      }),
    });
    if (!response.ok) throw new BadRequestException('Failed to refresh Google token');
    return response.json();
  }

  private async refreshMicrosoftToken(refreshToken: string): Promise<any> {
    const clientId = this.configService.get<string>('MICROSOFT_CLIENT_ID');
    const clientSecret = this.configService.get<string>('MICROSOFT_CLIENT_SECRET');
    const response = await fetch(this.MICROSOFT_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        refresh_token: refreshToken,
        client_id: clientId!,
        client_secret: clientSecret!,
        grant_type: 'refresh_token',
      }),
    });
    if (!response.ok) throw new BadRequestException('Failed to refresh Microsoft token');
    return response.json();
  }

  private async exchangeInstagramCode(code: string): Promise<any> {
    const clientId = this.configService.get<string>('INSTAGRAM_CLIENT_ID');
    const clientSecret = this.configService.get<string>('INSTAGRAM_CLIENT_SECRET');
    const redirectUri = this.configService.get<string>('INSTAGRAM_REDIRECT_URI');
    const response = await fetch(this.INSTAGRAM_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId!,
        client_secret: clientSecret!,
        redirect_uri: redirectUri!,
        grant_type: 'authorization_code',
      }),
    });
    if (!response.ok)
      throw new BadRequestException('Failed to exchange Instagram authorization code');
    return response.json();
  }

  private async exchangeFacebookCode(code: string): Promise<any> {
    const clientId = this.configService.get<string>('FACEBOOK_CLIENT_ID');
    const clientSecret = this.configService.get<string>('FACEBOOK_CLIENT_SECRET');
    const redirectUri = this.configService.get<string>('FACEBOOK_REDIRECT_URI');
    const response = await fetch(this.FACEBOOK_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId!,
        client_secret: clientSecret!,
        redirect_uri: redirectUri!,
      }),
    });
    if (!response.ok)
      throw new BadRequestException('Failed to exchange Facebook authorization code');
    return response.json();
  }

  private async refreshInstagramToken(refreshToken: string): Promise<any> {
    const response = await fetch(this.INSTAGRAM_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'ig_refresh_token',
        access_token: refreshToken,
      }),
    });
    if (!response.ok) throw new BadRequestException('Failed to refresh Instagram token');
    return response.json();
  }

  private async refreshFacebookToken(refreshToken: string): Promise<any> {
    const clientId = this.configService.get<string>('FACEBOOK_CLIENT_ID');
    const clientSecret = this.configService.get<string>('FACEBOOK_CLIENT_SECRET');
    const response = await fetch(this.FACEBOOK_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'fb_exchange_token',
        client_id: clientId!,
        client_secret: clientSecret!,
        fb_exchange_token: refreshToken,
      }),
    });
    if (!response.ok) throw new BadRequestException('Failed to refresh Facebook token');
    return response.json();
  }
}
