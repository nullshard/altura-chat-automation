import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../auth.service';

// jose is ESM-only. TS with module:commonjs compiles import('jose') to require('jose'), which fails.
// Use Function so the compiler does not emit require() and Node runs real dynamic import() at runtime.
function loadJose(): Promise<typeof import('jose')> {
  return new Function('return import("jose")')();
}
type JoseModule = typeof import('jose');
type JWKS = ReturnType<JoseModule['createRemoteJWKSet']>;

@Injectable()
export class SupabaseJwtGuard implements CanActivate {
  private jwksUrl: string | null = null;
  private apiKey: string | null = null;
  private supabaseUrl: string | null = null;
  private JWKS: JWKS | null = null;
  private joseModule: Promise<JoseModule> | null = null;

  constructor(private readonly authService: AuthService) {
    const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!supabaseUrl) {
      console.warn('WARNING: SUPABASE_URL not set in SupabaseJwtGuard');
    } else {
      const apiKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      const jwksUrl = `${supabaseUrl}/auth/v1/.well-known/jwks.json`;
      console.log(
        `[SupabaseJwtGuard] Init: URL=${supabaseUrl}, KeyExists=${!!apiKey}, KeyLen=${apiKey?.length}, JWKS_URL=${jwksUrl}`
      );
      this.supabaseUrl = supabaseUrl;
      this.apiKey = apiKey ?? null;
      this.jwksUrl = jwksUrl;
      this.joseModule = loadJose();
    }
  }

  private async getJWKS(): Promise<JWKS> {
    if (this.JWKS) return this.JWKS;
    if (!this.joseModule || !this.jwksUrl || !this.apiKey) {
      throw new Error('Missing Supabase URL or key');
    }
    const jose = await this.joseModule;
    this.JWKS = jose.createRemoteJWKSet(new URL(this.jwksUrl), {
      headers: { apikey: this.apiKey },
    });
    return this.JWKS;
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('No token provided');
    }

    if (!this.jwksUrl || !this.supabaseUrl) {
      throw new UnauthorizedException('Auth not configured');
    }

    try {
      const JWKS = await this.getJWKS();
      const jose = this.joseModule ? await this.joseModule : await loadJose();
      const supabaseUrl = this.supabaseUrl;
      const { payload } = await jose.jwtVerify(token, JWKS, {
        issuer: `${supabaseUrl}/auth/v1`,
      });

      // Store Supabase user payload
      request['supabaseUser'] = payload;

      // Load user profile and organizations
      const userData = await this.authService.getUserFromSupabaseJwt(payload as any);

      // Attach user to request
      request['user'] = userData.user;
      request['organizations'] = userData.organizations;

      return true;
    } catch (err) {
      console.error('Supabase token verification failed:', err);
      throw new UnauthorizedException('Invalid Supabase token');
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    // Check cookies first (for backward compatibility)
    const cookieToken = request.cookies?.['access_token'];
    if (cookieToken) {
      return cookieToken;
    }

    // Then check Authorization header
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
