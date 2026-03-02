import { ApiProperty } from '@nestjs/swagger';
import { ExecutionStatus } from '@repo/drizzle';

export class RecentExecutionDto {
  @ApiProperty({ description: 'Execution ID' })
  id: string;

  @ApiProperty({ description: 'Agent type' })
  agentType: string;

  @ApiProperty({ enum: ExecutionStatus, description: 'Execution status' })
  status: ExecutionStatus;

  @ApiProperty({ description: 'Execution timestamp' })
  createdAt: Date;
}

export class UserActivityDto {
  @ApiProperty({ description: 'Total execution count' })
  executionCount: number;

  @ApiProperty({ description: 'Last active timestamp', required: false })
  lastActiveAt?: Date;

  @ApiProperty({ type: [RecentExecutionDto], description: 'Recent executions (up to 10)' })
  recentExecutions: RecentExecutionDto[];
}
