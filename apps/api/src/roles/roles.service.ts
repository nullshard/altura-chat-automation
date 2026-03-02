import { Injectable, ForbiddenException } from '@nestjs/common';
import { Role } from '@repo/drizzle';
import { RoleDto, RolePermissionDto } from './dto/role.dto';

@Injectable()
export class RolesService {
  getRoles(): RoleDto[] {
    return [
      {
        role: Role.ADMIN,
        displayName: 'Administrator',
        permissions: [
          { resource: 'users', actions: ['create', 'read', 'update', 'delete'] },
          { resource: 'agents', actions: ['create', 'read', 'update', 'delete', 'execute'] },
          { resource: 'datasources', actions: ['create', 'read', 'update', 'delete'] },
          { resource: 'channels', actions: ['create', 'read', 'update', 'delete'] },
          { resource: 'settings', actions: ['read', 'update'] },
          { resource: 'analytics', actions: ['read'] },
          { resource: 'audit-logs', actions: ['read'] },
        ],
      },
      {
        role: Role.EDITOR,
        displayName: 'Editor',
        permissions: [
          { resource: 'users', actions: ['read'] },
          { resource: 'agents', actions: ['create', 'read', 'update', 'execute'] },
          { resource: 'datasources', actions: ['create', 'read', 'update'] },
          { resource: 'channels', actions: ['create', 'read', 'update'] },
          { resource: 'analytics', actions: ['read'] },
        ],
      },
      {
        role: Role.VIEWER,
        displayName: 'Viewer',
        permissions: [
          { resource: 'users', actions: ['read'] },
          { resource: 'agents', actions: ['read'] },
          { resource: 'datasources', actions: ['read'] },
          { resource: 'channels', actions: ['read'] },
          { resource: 'analytics', actions: ['read'] },
        ],
      },
    ];
  }

  getRolePermissions(role: Role): RolePermissionDto[] {
    const roleData = this.getRoles().find((r) => r.role === role);
    return roleData?.permissions || [];
  }

  validateRoleEscalation(assignerRole: Role, targetRole: Role): void {
    if (assignerRole === Role.EDITOR && targetRole === Role.ADMIN) {
      throw new ForbiddenException('Editors cannot assign Admin role');
    }
    if (assignerRole === Role.VIEWER) {
      throw new ForbiddenException('Viewers cannot assign roles');
    }
  }
}
