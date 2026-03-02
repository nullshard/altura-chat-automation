import { ApiProperty } from '@nestjs/swagger';
import { ExecutionStatus } from '@repo/drizzle';

export class ExecutionListDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  agentType: string;

  @ApiProperty({ enum: ExecutionStatus })
  status: ExecutionStatus;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty({ required: false })
  duration?: number; // in milliseconds
}
