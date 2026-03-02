import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { agentExecution, ExecutionStatus } from '@repo/drizzle';
import { eq, and, gte, lte, desc, asc, count, isNotNull, SQL } from 'drizzle-orm';

@Injectable()
export class AnalyticsRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async countExecutions(where: SQL) {
    const [row] = await this.drizzle.db
      .select({ count: count() })
      .from(agentExecution)
      .where(where);
    return row?.count ?? 0;
  }

  async countExecutionsByStatus(where: SQL, status: string) {
    const [row] = await this.drizzle.db
      .select({ count: count() })
      .from(agentExecution)
      .where(and(where, eq(agentExecution.status, status as ExecutionStatus)));
    return row?.count ?? 0;
  }

  async getLastExecution(organizationId: string) {
    const [last] = await this.drizzle.db
      .select({ createdAt: agentExecution.createdAt })
      .from(agentExecution)
      .where(eq(agentExecution.organizationId, organizationId))
      .orderBy(desc(agentExecution.createdAt))
      .limit(1);
    return last;
  }

  async getExecutionsByAgentType(organizationId: string) {
    return this.drizzle.db
      .select({
        agentType: agentExecution.agentType,
        count: count(),
      })
      .from(agentExecution)
      .where(eq(agentExecution.organizationId, organizationId))
      .groupBy(agentExecution.agentType);
  }

  async getRecentExecutions(organizationId: string, limit: number) {
    return this.drizzle.db
      .select({
        id: agentExecution.id,
        agentType: agentExecution.agentType,
        status: agentExecution.status,
        createdAt: agentExecution.createdAt,
      })
      .from(agentExecution)
      .where(eq(agentExecution.organizationId, organizationId))
      .orderBy(desc(agentExecution.createdAt))
      .limit(limit);
  }

  async getExecutionsWithDuration(where: SQL) {
    return this.drizzle.db
      .select({
        startedAt: agentExecution.startedAt,
        completedAt: agentExecution.completedAt,
      })
      .from(agentExecution)
      .where(
        and(where, isNotNull(agentExecution.startedAt), isNotNull(agentExecution.completedAt))
      );
  }

  async getExecutionsTimeSeries(where: SQL) {
    return this.drizzle.db
      .select({
        createdAt: agentExecution.createdAt,
        status: agentExecution.status,
      })
      .from(agentExecution)
      .where(where)
      .orderBy(asc(agentExecution.createdAt));
  }

  async getTopAgentTypes(organizationId: string, limit: number) {
    return this.drizzle.db
      .select({
        agentType: agentExecution.agentType,
        count: count(),
      })
      .from(agentExecution)
      .where(eq(agentExecution.organizationId, organizationId))
      .groupBy(agentExecution.agentType)
      .orderBy(desc(count()))
      .limit(limit);
  }

  async countByAgentTypeAndStatus(organizationId: string, agentType: string, status: string) {
    const [row] = await this.drizzle.db
      .select({ count: count() })
      .from(agentExecution)
      .where(
        and(
          eq(agentExecution.organizationId, organizationId),
          eq(agentExecution.agentType, agentType),
          eq(agentExecution.status, status as ExecutionStatus)
        )
      );
    return row?.count ?? 0;
  }

  buildWhereClause(
    organizationId: string,
    params: {
      agentType?: string;
      status?: string;
      startDate?: string;
      endDate?: string;
    }
  ): SQL {
    const conditions: SQL[] = [eq(agentExecution.organizationId, organizationId)];
    if (params.agentType) conditions.push(eq(agentExecution.agentType, params.agentType));
    if (params.status) conditions.push(eq(agentExecution.status, params.status as ExecutionStatus));
    if (params.startDate)
      conditions.push(gte(agentExecution.createdAt, new Date(params.startDate)));
    if (params.endDate) conditions.push(lte(agentExecution.createdAt, new Date(params.endDate)));
    return conditions.length > 1 ? and(...conditions)! : conditions[0]!;
  }
}
