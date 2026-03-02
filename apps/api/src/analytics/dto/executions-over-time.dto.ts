import { ApiProperty } from '@nestjs/swagger';

export class ExecutionsOverTimeDto {
  @ApiProperty({ description: 'Date (YYYY-MM-DD)' })
  date: string;

  @ApiProperty({ description: 'Total executions count' })
  count: number;

  @ApiProperty({ description: 'Successful executions count' })
  successCount: number;

  @ApiProperty({ description: 'Failed executions count' })
  errorCount: number;
}
