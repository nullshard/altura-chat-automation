import { Injectable, NotFoundException } from '@nestjs/common';
import { AuditLogsRepository } from './audit-logs.repository';
import type { ActionType, ResourceType } from '@repo/drizzle';
import { GetAuditLogsQueryDto } from './dto/get-audit-logs-query.dto';

interface LogWithUser {
  user?: { fullName?: string | null; email?: string | null } | null;
}

@Injectable()
export class AuditLogsService {
  constructor(private readonly auditLogsRepo: AuditLogsRepository) {}

  async create(data: {
    organizationId: string;
    userId: string;
    action: ActionType;
    resourceType: ResourceType;
    resourceId?: string;
    metadata?: Record<string, unknown>;
    ipAddress?: string;
    userAgent?: string;
  }) {
    const created = await this.auditLogsRepo.create({
      organizationId: data.organizationId,
      userId: data.userId,
      action: data.action,
      resourceType: data.resourceType,
      resourceId: data.resourceId,
      metadata: data.metadata ? JSON.stringify(data.metadata) : null,
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
    });
    return created!;
  }

  async findAll(organizationId: string, query: GetAuditLogsQueryDto) {
    const { userId, action, resourceType, startDate, endDate, page = 1, limit = 50 } = query;

    const { logs, total } = await this.auditLogsRepo.findAll({
      organizationId,
      userId,
      action,
      resourceType,
      startDate,
      endDate,
      page,
      limit,
    });

    return {
      data: logs.map((log) => ({
        id: log.id,
        userId: log.userId,
        userName: (log as LogWithUser).user?.fullName || (log as LogWithUser).user?.email || '',
        action: log.action,
        resourceType: log.resourceType,
        resourceId: log.resourceId,
        createdAt: log.createdAt,
      })),
      total,
      page,
      limit,
    };
  }

  async findOne(id: string, organizationId: string) {
    const log = await this.auditLogsRepo.findOne(id, organizationId);

    if (!log) {
      throw new NotFoundException('Audit log not found');
    }

    return {
      id: log.id,
      userId: log.userId,
      userName: (log as LogWithUser).user?.fullName || (log as LogWithUser).user?.email || '',
      action: log.action,
      resourceType: log.resourceType,
      resourceId: log.resourceId,
      metadata: log.metadata ? JSON.parse(String(log.metadata)) : null,
      ipAddress: log.ipAddress,
      userAgent: log.userAgent,
      createdAt: log.createdAt,
    };
  }
}
