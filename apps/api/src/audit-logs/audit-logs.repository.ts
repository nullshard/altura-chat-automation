import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { auditLog, user } from '@repo/drizzle';
import type { ActionType, ResourceType } from '@repo/drizzle';
import { eq, and, gte, lte, desc, count, SQL, sql } from 'drizzle-orm';

@Injectable()
export class AuditLogsRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async create(data: {
    organizationId: string;
    userId: string;
    action: ActionType;
    resourceType: ResourceType;
    resourceId?: string;
    metadata?: string | null;
    ipAddress?: string;
    userAgent?: string;
  }) {
    const [log] = await this.drizzle.db
      .insert(auditLog)
      .values(data as typeof auditLog.$inferInsert)
      .returning();
    return log;
  }

  async findAll(params: {
    organizationId: string;
    userId?: string;
    action?: ActionType;
    resourceType?: ResourceType;
    startDate?: string;
    endDate?: string;
    page: number;
    limit: number;
  }) {
    const conditions: SQL[] = [eq(auditLog.organizationId, params.organizationId)];
    if (params.userId) conditions.push(eq(auditLog.userId, params.userId));
    if (params.action) conditions.push(eq(auditLog.action, params.action));
    if (params.resourceType) conditions.push(eq(auditLog.resourceType, params.resourceType));
    if (params.startDate) conditions.push(gte(auditLog.createdAt, new Date(params.startDate)));
    if (params.endDate) conditions.push(lte(auditLog.createdAt, new Date(params.endDate)));

    const whereClause = conditions.length > 1 ? and(...conditions) : conditions[0]!;

    const [rows, totalResult] = await Promise.all([
      this.drizzle.db
        .select({
          id: auditLog.id,
          userId: auditLog.userId,
          organizationId: auditLog.organizationId,
          action: auditLog.action,
          resourceType: auditLog.resourceType,
          resourceId: auditLog.resourceId,
          metadata: auditLog.metadata,
          ipAddress: auditLog.ipAddress,
          userAgent: auditLog.userAgent,
          createdAt: auditLog.createdAt,
          userFullName: sql<string | null>`"User"."fullName"`.as('user_full_name'),
          userEmail: user.email,
        })
        .from(auditLog)
        .leftJoin(user, eq(auditLog.userId, user.id))
        .where(whereClause)
        .orderBy(desc(auditLog.createdAt))
        .limit(params.limit)
        .offset((params.page - 1) * params.limit),
      this.drizzle.db.select({ count: count() }).from(auditLog).where(whereClause),
    ]);

    const logs = rows.map((row) => ({
      ...row,
      user:
        row.userFullName || row.userEmail
          ? { fullName: row.userFullName, email: row.userEmail }
          : null,
    }));
    return { logs, total: totalResult[0]?.count ?? 0 };
  }

  async findOne(id: string, organizationId: string) {
    const [row] = await this.drizzle.db
      .select({
        id: auditLog.id,
        userId: auditLog.userId,
        organizationId: auditLog.organizationId,
        action: auditLog.action,
        resourceType: auditLog.resourceType,
        resourceId: auditLog.resourceId,
        metadata: auditLog.metadata,
        ipAddress: auditLog.ipAddress,
        userAgent: auditLog.userAgent,
        createdAt: auditLog.createdAt,
        userFullName: sql<string | null>`"User"."fullName"`.as('user_full_name'),
        userEmail: user.email,
      })
      .from(auditLog)
      .leftJoin(user, eq(auditLog.userId, user.id))
      .where(and(eq(auditLog.id, id), eq(auditLog.organizationId, organizationId)))
      .limit(1);

    if (!row) return null;
    return {
      ...row,
      user:
        row.userFullName || row.userEmail
          ? { fullName: row.userFullName, email: row.userEmail }
          : null,
    };
  }
}
