import { Controller, Get, Param, Query, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuditLogsService } from './audit-logs.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';
import { Request } from 'express';
import { GetAuditLogsQueryDto } from './dto/get-audit-logs-query.dto';
import { AuditLogDto, AuditLogDetailDto } from './dto/audit-log.dto';

@ApiTags('Audit Logs')
@ApiBearerAuth('access_token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN) // Admin only
@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @Get()
  @ApiOperation({ summary: 'Get audit logs with filters (Admin only)' })
  @ApiResponse({ status: 200, description: 'Paginated audit logs', type: [AuditLogDto] })
  findAll(@Req() req: Request, @Query() query: GetAuditLogsQueryDto) {
    const user = req['user'] as any;
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);
    return this.auditLogsService.findAll(organizationId, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get audit log details (Admin only)' })
  @ApiResponse({ status: 200, type: AuditLogDetailDto })
  @ApiResponse({ status: 404, description: 'Audit log not found' })
  findOne(@Param('id') id: string, @Req() req: Request) {
    const user = req['user'] as any;
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);
    return this.auditLogsService.findOne(id, organizationId);
  }
}
