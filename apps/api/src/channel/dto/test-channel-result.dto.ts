import { ApiProperty } from '@nestjs/swagger';

export class TestChannelResultDto {
  @ApiProperty({ example: 'SUCCESS', enum: ['SUCCESS', 'FAILURE'] })
  status: 'SUCCESS' | 'FAILURE';

  @ApiProperty({ example: 'Channel test completed', required: false })
  message?: string;
}
