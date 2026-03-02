import { Injectable } from '@nestjs/common';
import { AnalyticsRepository } from './analytics.repository';
import type { ExecutionStatus } from '@repo/drizzle';
import { GetAnalyticsQueryDto } from './dto/get-analytics-query.dto';
import { ExecutionsOverTimeDto } from './dto/executions-over-time.dto';
import { AnalyticsMetricsDto, TopAgentDto, ErrorTrendDto } from './dto/analytics-metrics.dto';

@Injectable()
export class AnalyticsService {
  constructor(private readonly analyticsRepo: AnalyticsRepository) {}

  async getSummary(organizationId: string) {
    const where = this.analyticsRepo.buildWhereClause(organizationId, {});

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthWhere = this.analyticsRepo.buildWhereClause(organizationId, {
      startDate: startOfMonth.toISOString(),
    });

    const [totalExecutions, currentMonthExecutions, successCount, errorCount, lastExecution] =
      await Promise.all([
        this.analyticsRepo.countExecutions(where),
        this.analyticsRepo.countExecutions(monthWhere),
        this.analyticsRepo.countExecutionsByStatus(where, 'SUCCESS'),
        this.analyticsRepo.countExecutionsByStatus(where, 'ERROR'),
        this.analyticsRepo.getLastExecution(organizationId),
      ]);

    return {
      totalExecutions,
      currentMonthExecutions,
      successCount,
      errorCount,
      lastExecutionAt: lastExecution?.createdAt ?? null,
    };
  }

  async getByAgentType(organizationId: string) {
    const rows = await this.analyticsRepo.getExecutionsByAgentType(organizationId);
    return rows.map((r) => ({ agentType: r.agentType, count: r.count }));
  }

  async getRecentExecutions(organizationId: string, limit: number = 20) {
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    return this.analyticsRepo.getRecentExecutions(organizationId, safeLimit);
  }

  async getExecutionsOverTime(
    organizationId: string,
    query: GetAnalyticsQueryDto
  ): Promise<ExecutionsOverTimeDto[]> {
    const where = this.analyticsRepo.buildWhereClause(organizationId, query);
    const executions = await this.analyticsRepo.getExecutionsTimeSeries(where);

    return this.aggregateByInterval(
      executions as { createdAt: Date; status: ExecutionStatus }[],
      query.interval || 'daily'
    );
  }

  async getAverageDuration(organizationId: string, query: GetAnalyticsQueryDto) {
    const where = this.analyticsRepo.buildWhereClause(organizationId, query);
    const executions = await this.analyticsRepo.getExecutionsWithDuration(where);

    const durations = (executions as { startedAt: Date | null; completedAt: Date | null }[])
      .filter((e) => e.startedAt && e.completedAt)
      .map((e) => e.completedAt!.getTime() - e.startedAt!.getTime());

    return {
      averageDuration:
        durations.length > 0 ? durations.reduce((a, b) => a + b, 0) / durations.length : 0,
      totalExecutions: durations.length,
      minDuration: durations.length > 0 ? Math.min(...durations) : 0,
      maxDuration: durations.length > 0 ? Math.max(...durations) : 0,
    };
  }

  async getTopAgents(organizationId: string, limit: number = 10): Promise<TopAgentDto[]> {
    const agents = await this.analyticsRepo.getTopAgentTypes(organizationId, limit);

    return Promise.all(
      agents.map(async (agent) => {
        const successCount = await this.analyticsRepo.countByAgentTypeAndStatus(
          organizationId,
          agent.agentType,
          'SUCCESS'
        );
        return {
          agentType: agent.agentType,
          count: agent.count,
          successRate: agent.count > 0 ? (successCount / agent.count) * 100 : 0,
        };
      })
    );
  }

  async getMetrics(
    organizationId: string,
    query: GetAnalyticsQueryDto
  ): Promise<AnalyticsMetricsDto> {
    const where = this.analyticsRepo.buildWhereClause(organizationId, query);

    const [totalExecutions, successCount, errorCount] = await Promise.all([
      this.analyticsRepo.countExecutions(where),
      this.analyticsRepo.countExecutionsByStatus(where, 'SUCCESS'),
      this.analyticsRepo.countExecutionsByStatus(where, 'ERROR'),
    ]);

    const [avgDuration, topAgents, executionsOverTime] = await Promise.all([
      this.getAverageDuration(organizationId, query),
      this.getTopAgents(organizationId, 5),
      this.getExecutionsOverTime(organizationId, query),
    ]);

    return {
      totalExecutions,
      successRate: totalExecutions > 0 ? (successCount / totalExecutions) * 100 : 0,
      errorRate: totalExecutions > 0 ? (errorCount / totalExecutions) * 100 : 0,
      averageDuration: avgDuration.averageDuration,
      topAgents,
      executionsOverTime,
      errorTrends: this.calculateErrorTrends(executionsOverTime),
    };
  }

  private aggregateByInterval(
    executions: Array<{ createdAt: Date; status: ExecutionStatus }>,
    interval: 'daily' | 'weekly'
  ): ExecutionsOverTimeDto[] {
    const grouped = new Map<string, { count: number; successCount: number; errorCount: number }>();

    executions.forEach((ex) => {
      const date = this.getIntervalKey(ex.createdAt, interval);
      const existing = grouped.get(date) || { count: 0, successCount: 0, errorCount: 0 };
      existing.count++;
      if (ex.status === 'SUCCESS') existing.successCount++;
      if (ex.status === 'ERROR') existing.errorCount++;
      grouped.set(date, existing);
    });

    return Array.from(grouped.entries())
      .map(([date, data]) => ({
        date,
        count: data.count,
        successCount: data.successCount,
        errorCount: data.errorCount,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  private getIntervalKey(date: Date, interval: 'daily' | 'weekly'): string {
    if (interval === 'daily') {
      return date.toISOString().split('T')[0];
    }
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    d.setDate(diff);
    return d.toISOString().split('T')[0];
  }

  private calculateErrorTrends(executionsOverTime: ExecutionsOverTimeDto[]): ErrorTrendDto[] {
    return executionsOverTime.map((ex) => ({
      date: ex.date,
      errorCount: ex.errorCount,
      errorRate: ex.count > 0 ? (ex.errorCount / ex.count) * 100 : 0,
    }));
  }
}
