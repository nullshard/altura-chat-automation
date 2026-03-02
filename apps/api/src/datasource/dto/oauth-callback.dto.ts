import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class OAuthCallbackDto {
  @ApiProperty({ example: 'authorization_code_here' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'random_state_token' })
  @IsString()
  state: string;

  @ApiProperty({ required: false, example: 'access_denied' })
  @IsString()
  @IsOptional()
  error?: string;
}
