import { ApiProperty } from '@nestjs/swagger';
import { ExecutionsOverTimeDto } from './executions-over-time.dto';

export class TopAgentDto {
  @ApiProperty({ description: 'Agent type' })
  agentType: string;

  @ApiProperty({ description: 'Total execution count' })
  count: number;

  @ApiProperty({ description: 'Success rate percentage' })
  successRate: number;
}

export class ErrorTrendDto {
  @ApiProperty({ description: 'Date (YYYY-MM-DD)' })
  date: string;

  @ApiProperty({ description: 'Error count' })
  errorCount: number;

  @ApiProperty({ description: 'Error rate percentage' })
  errorRate: number;
}

export class AnalyticsMetricsDto {
  @ApiProperty({ description: 'Total executions count' })
  totalExecutions: number;

  @ApiProperty({ description: 'Success rate percentage' })
  successRate: number;

  @ApiProperty({ description: 'Error rate percentage' })
  errorRate: number;

  @ApiProperty({ description: 'Average execution duration in milliseconds' })
  averageDuration: number;

  @ApiProperty({ type: [TopAgentDto], description: 'Top agents by usage' })
  topAgents: TopAgentDto[];

  @ApiProperty({ type: [ExecutionsOverTimeDto], description: 'Executions over time' })
  executionsOverTime: ExecutionsOverTimeDto[];

  @ApiProperty({ type: [ErrorTrendDto], description: 'Error trends over time' })
  errorTrends: ErrorTrendDto[];
}
