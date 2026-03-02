import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from '@repo/drizzle';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const { user, organizations } = request;

    if (!user) {
      return false;
    }

    // Organization-scoped routes (e.g. /organizations/:id/...):
    // Only treat :id as organizationId when the route is under /organizations
    const baseUrl: string | undefined = request.baseUrl;
    const isOrganizationRoute = typeof baseUrl === 'string' && baseUrl.includes('/organizations');
    const orgId = isOrganizationRoute ? request.params?.['id'] : undefined;

    if (orgId && Array.isArray(organizations)) {
      const membership = organizations.find((o: { id: string; role: string }) => o.id === orgId);
      if (!membership) {
        return false; // not a member of this organization
      }
      return requiredRoles.some((role) => membership.role === role);
    }

    // Non-org routes (including /datasources): use user.role if set
    if (!user.role) {
      return false;
    }
    return requiredRoles.some((role) => user.role === role);
  }
}
