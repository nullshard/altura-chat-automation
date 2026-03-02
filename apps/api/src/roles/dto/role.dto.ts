import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@repo/drizzle';

export class RolePermissionDto {
  @ApiProperty({ description: 'Resource name' })
  resource: string;

  @ApiProperty({ type: [String], description: 'Allowed actions' })
  actions: string[];
}

export class RoleDto {
  @ApiProperty({ enum: Role, description: 'Role enum value' })
  role: Role;

  @ApiProperty({ description: 'Human-readable role name' })
  displayName: string;

  @ApiProperty({ type: [RolePermissionDto], description: 'Role permissions' })
  permissions: RolePermissionDto[];
}
