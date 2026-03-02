import { IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ToggleAgentDto {
  @ApiProperty({ example: false })
  @IsBoolean()
  isActive: boolean;
}
