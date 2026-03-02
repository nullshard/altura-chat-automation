import { ApiProperty } from '@nestjs/swagger';

export class TestConnectionResultDto {
  @ApiProperty({ example: 'SUCCESS', enum: ['SUCCESS', 'FAILURE'] })
  status: 'SUCCESS' | 'FAILURE';

  @ApiProperty({ example: 'Connection established successfully', required: false })
  message?: string;
}
