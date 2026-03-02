import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';
import { RoleDto, RolePermissionDto } from './dto/role.dto';

@ApiTags('Roles')
@ApiBearerAuth('access_token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({ summary: 'List available roles and permissions' })
  @ApiResponse({ status: 200, type: [RoleDto] })
  getRoles() {
    return this.rolesService.getRoles();
  }

  @Get(':role/permissions')
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({ summary: 'Get permissions for specific role' })
  @ApiParam({ name: 'role', enum: Role, description: 'Role to query' })
  @ApiResponse({ status: 200, type: [RolePermissionDto] })
  getRolePermissions(@Param('role') role: Role) {
    return this.rolesService.getRolePermissions(role);
  }
}
