import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class AttachToolDto {
  @ApiProperty({ example: 'uuid' })
  @IsUUID('4')
  toolId: string;
}
