import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsOptional } from 'class-validator';
import { AgentType, ExecutionStatus } from '@repo/drizzle';

export class GetAnalyticsQueryDto {
  @ApiProperty({ required: false, description: 'Start date for filtering (ISO 8601)' })
  @IsDateString()
  @IsOptional()
  startDate?: string;

  @ApiProperty({ required: false, description: 'End date for filtering (ISO 8601)' })
  @IsDateString()
  @IsOptional()
  endDate?: string;

  @ApiProperty({ enum: AgentType, required: false, description: 'Filter by agent type' })
  @IsEnum(AgentType)
  @IsOptional()
  agentType?: AgentType;

  @ApiProperty({
    enum: ExecutionStatus,
    required: false,
    description: 'Filter by execution status',
  })
  @IsEnum(ExecutionStatus)
  @IsOptional()
  status?: ExecutionStatus;

  @ApiProperty({ enum: ['daily', 'weekly'], required: false, description: 'Time series interval' })
  @IsEnum(['daily', 'weekly'])
  @IsOptional()
  interval?: 'daily' | 'weekly';
}
