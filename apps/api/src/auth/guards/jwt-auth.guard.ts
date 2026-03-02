import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { SupabaseJwtGuard } from './supabase-jwt.guard';

/**
 * JWT Auth Guard - validates Supabase JWT from cookie or Authorization header.
 * Delegates to SupabaseJwtGuard so all protected routes work with the same auth.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly supabaseJwtGuard: SupabaseJwtGuard) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    // Check cookies first, then header, to see if there is *any* token
    const token = request.cookies?.['access_token'] || this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('No authentication token found');
    }

    // Delegate full verification and user attachment to SupabaseJwtGuard
    return this.supabaseJwtGuard.canActivate(context);
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
