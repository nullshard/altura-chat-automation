import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { agentExecution, organization, ExecutionStatus } from '@repo/drizzle';
import { eq, and, gte, lte, desc, count } from 'drizzle-orm';

@Injectable()
export class AgentRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async createExecution(data: typeof agentExecution.$inferInsert) {
    const [execution] = await this.drizzle.db.insert(agentExecution).values(data).returning();
    return execution;
  }

  async updateExecution(
    id: string,
    data: Partial<typeof agentExecution.$inferInsert>
  ): Promise<any> {
    return this.drizzle.db
      .update(agentExecution)
      .set(data as any)
      .where(eq(agentExecution.id, id));
  }

  async findExecutionById(id: string, organizationId: string) {
    const [execution] = await this.drizzle.db
      .select()
      .from(agentExecution)
      .where(and(eq(agentExecution.id, id), eq(agentExecution.organizationId, organizationId)));
    return execution;
  }

  async findExecutions(params: {
    organizationId: string;
    agentType?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    page: number;
    limit: number;
  }) {
    const conditions: any[] = [eq(agentExecution.organizationId, params.organizationId)];
    if (params.agentType) conditions.push(eq(agentExecution.agentType, params.agentType));
    if (params.status) conditions.push(eq(agentExecution.status, params.status as ExecutionStatus));
    if (params.startDate)
      conditions.push(gte(agentExecution.createdAt, new Date(params.startDate)));
    if (params.endDate) conditions.push(lte(agentExecution.createdAt, new Date(params.endDate)));

    const whereClause = conditions.length > 1 ? and(...conditions) : conditions[0]!;

    const [executions, totalResult] = await Promise.all([
      this.drizzle.db
        .select({
          id: agentExecution.id,
          agentType: agentExecution.agentType,
          status: agentExecution.status,
          createdAt: agentExecution.createdAt,
          startedAt: agentExecution.startedAt,
          completedAt: agentExecution.completedAt,
        })
        .from(agentExecution)
        .where(whereClause)
        .orderBy(desc(agentExecution.createdAt))
        .limit(params.limit)
        .offset((params.page - 1) * params.limit),
      this.drizzle.db.select({ count: count() }).from(agentExecution).where(whereClause),
    ]);

    return {
      executions,
      total: totalResult[0]?.count ?? 0,
    };
  }

  async getOrganizationPlan(organizationId: string) {
    const [org] = await this.drizzle.db
      .select({ plan: organization.plan })
      .from(organization)
      .where(eq(organization.id, organizationId));
    return org;
  }

  async getMonthlyUsageCount(organizationId: string, startOfMonth: Date) {
    const [usageRow] = await this.drizzle.db
      .select({ count: count() })
      .from(agentExecution)
      .where(
        and(
          eq(agentExecution.organizationId, organizationId),
          gte(agentExecution.createdAt, startOfMonth)
        )
      );
    return usageRow?.count ?? 0;
  }
}
