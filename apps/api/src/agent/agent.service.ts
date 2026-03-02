import {
  Injectable,
  InternalServerErrorException,
  Logger,
  BadRequestException,
  HttpException,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ConfigService } from '@nestjs/config';
import { ExecutionStatus } from '@repo/drizzle';
import { AgentRepository } from './agent.repository';
import {
  AgentExecutionContext,
  AgentExecutionResult,
} from './interfaces/agent-execution.interface';
import { GetExecutionsQueryDto } from './dto/get-executions-query.dto';
import { ExecutionDetailDto } from './dto/execution-detail.dto';

@Injectable()
export class AgentService {
  private readonly logger = new Logger(AgentService.name);
  private readonly n8nBaseUrl: string;
  private readonly n8nApiKey: string;

  private readonly AGENT_WORKFLOW_MAP: Record<string, string> = {
    // legacy lowercase keys
    sales: 'sales-agent',
    support: 'support-agent',
    onboarding: 'onboarding-agent',
    // AgentType enum-style keys
    SALES: 'sales-agent',
    SUPPORT: 'support-agent',
    // Map CODE_ASSISTANT to the n8n webhook (test URL for now)
    CODE_ASSISTANT: 'webhook-test/da88dbca-6b25-4d6e-a6fd-fc74c252fc7b',
  };

  private readonly PLAN_LIMITS: Record<string, number> = {
    FREE: 100,
    BASIC: 1000,
    PREMIUM: 10000,
    ENTERPRISE: Infinity,
  };

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly agentRepo: AgentRepository
  ) {
    this.n8nBaseUrl = this.configService.getOrThrow<string>('N8N_WEBHOOK_URL');
    this.n8nApiKey = this.configService.get<string>('N8N_API_KEY') || '';
  }

  async executeAgent(
    agentType: string,
    input: Record<string, unknown>,
    context: AgentExecutionContext
  ): Promise<AgentExecutionResult> {
    await this.checkUsageLimit(context.organizationId);

    const workflowId =
      this.AGENT_WORKFLOW_MAP[agentType] ||
      this.AGENT_WORKFLOW_MAP[agentType.toLowerCase() as string];
    if (!workflowId) {
      throw new BadRequestException(`Unknown agent type: ${agentType}`);
    }

    const execution = await this.agentRepo.createExecution({
      userId: context.userId,
      organizationId: context.organizationId,
      agentType,
      status: ExecutionStatus.PENDING,
      input: JSON.stringify(input),
    } as any);

    if (!execution) throw new InternalServerErrorException('Failed to create execution');

    const executionId = execution.id;
    this.logger.log(
      `Executing agent ${agentType} (${executionId}) for tenant ${context.organizationId}`
    );

    await this.agentRepo.updateExecution(executionId, {
      status: ExecutionStatus.RUNNING,
      startedAt: new Date(),
    } as any);

    const securePayload = {
      ...input,
      _context: {
        ...context,
        executionId,
        timestamp: new Date().toISOString(),
      },
    };

    try {
      const baseUrl = this.n8nBaseUrl.replace(/\/+$/, '');
      const url = `${baseUrl}/${workflowId}`;

      this.logger.log(
        `Calling n8n workflow URL: ${url} for agentType=${agentType}, org=${context.organizationId}`
      );

      const response = await firstValueFrom(
        this.httpService.post<unknown>(url, securePayload, {
          headers: {
            'X-N8N-API-KEY': this.n8nApiKey,
            'Content-Type': 'application/json',
          },
          timeout: 30000,
        })
      );

      await this.agentRepo.updateExecution(executionId, {
        status: ExecutionStatus.SUCCESS,
        output: JSON.stringify(response.data),
        completedAt: new Date(),
      } as any);

      return {
        executionId,
        status: 'SUCCESS',
        data: response.data,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      this.logger.error(`Agent execution ${executionId} failed`, error);

      await this.agentRepo.updateExecution(executionId, {
        status: ExecutionStatus.ERROR,
        error: (error as Error).message || 'Agent execution failed',
        completedAt: new Date(),
      } as any);

      throw new InternalServerErrorException('Agent execution failed');
    }
  }

  async getExecutions(
    organizationId: string,
    query: GetExecutionsQueryDto
  ): Promise<{ data: any[]; total: number; page: number; limit: number }> {
    const { agentType, status, startDate, endDate, page = 1, limit = 20 } = query;

    const result = await this.agentRepo.findExecutions({
      organizationId,
      agentType,
      status,
      startDate,
      endDate,
      page,
      limit,
    });

    return {
      data: result.executions.map((ex) => ({
        id: ex.id,
        agentType: ex.agentType,
        status: ex.status,
        createdAt: ex.createdAt,
        duration:
          ex.startedAt && ex.completedAt
            ? ex.completedAt.getTime() - ex.startedAt.getTime()
            : undefined,
      })),
      total: result.total,
      page,
      limit,
    };
  }

  async getExecutionById(id: string, organizationId: string): Promise<ExecutionDetailDto> {
    const execution = await this.agentRepo.findExecutionById(id, organizationId);
    if (!execution) throw new NotFoundException('Execution not found');

    return {
      id: execution.id,
      agentType: execution.agentType,
      status: execution.status,
      input: JSON.parse(execution.input),
      output: execution.output ? JSON.parse(execution.output) : undefined,
      error: execution.error,
      createdAt: execution.createdAt,
      startedAt: execution.startedAt,
      completedAt: execution.completedAt,
      duration:
        execution.startedAt && execution.completedAt
          ? execution.completedAt.getTime() - execution.startedAt.getTime()
          : undefined,
    };
  }

  async retryExecution(id: string, organizationId: string): Promise<AgentExecutionResult> {
    const original = await this.agentRepo.findExecutionById(id, organizationId);
    if (!original) throw new NotFoundException('Execution not found');

    if (original.status !== 'ERROR' && original.status !== 'CANCELLED') {
      throw new BadRequestException('Only failed or cancelled executions can be retried');
    }

    const input = JSON.parse(original.input);
    const context = {
      userId: original.userId,
      organizationId: original.organizationId,
      role: 'EDITOR' as const,
    };

    return this.executeAgent(original.agentType, input, context);
  }

  async cancelExecution(id: string, organizationId: string): Promise<{ message: string }> {
    const execution = await this.agentRepo.findExecutionById(id, organizationId);
    if (!execution) throw new NotFoundException('Execution not found');

    if (execution.status !== 'PENDING' && execution.status !== 'RUNNING') {
      throw new BadRequestException('Cannot cancel completed execution');
    }

    await this.agentRepo.updateExecution(id, {
      status: ExecutionStatus.CANCELLED,
      completedAt: new Date(),
    } as any);

    return { message: 'Execution cancelled successfully' };
  }

  private async checkUsageLimit(organizationId: string): Promise<void> {
    const org = await this.agentRepo.getOrganizationPlan(organizationId);
    if (!org) throw new InternalServerErrorException('Organization not found');

    const limit = this.PLAN_LIMITS[org.plan];
    if (limit === Infinity) return;

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const usage = await this.agentRepo.getMonthlyUsageCount(organizationId, startOfMonth);

    if (usage >= limit) {
      throw new HttpException(
        {
          code: 'USAGE_LIMIT_EXCEEDED',
          message: 'Monthly execution limit reached for your subscription plan.',
        },
        HttpStatus.TOO_MANY_REQUESTS
      );
    }
  }
}
