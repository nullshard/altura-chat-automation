import { ApiProperty } from '@nestjs/swagger';
import { ExecutionStatus } from '@repo/drizzle';

export class ExecutionDetailDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  agentType: string;

  @ApiProperty({ enum: ExecutionStatus })
  status: ExecutionStatus;

  @ApiProperty()
  input: Record<string, unknown>;

  @ApiProperty({ required: false })
  output?: Record<string, unknown>;

  @ApiProperty({ required: false })
  error?: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty({ required: false })
  startedAt?: Date;

  @ApiProperty({ required: false })
  completedAt?: Date;

  @ApiProperty({ required: false })
  duration?: number; // in milliseconds
}
