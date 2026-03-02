import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class InstagramConfigDto {
  @ApiProperty({ example: 'IGQVJxxxxxxxxxx' })
  @IsString()
  accessToken: string;

  @ApiProperty({ example: '17841405309211844' })
  @IsString()
  instagramAccountId: string;

  @ApiProperty({ example: 'IGQVJxxxxxxxxxx', required: false })
  @IsString()
  @IsOptional()
  refreshToken?: string;
}
