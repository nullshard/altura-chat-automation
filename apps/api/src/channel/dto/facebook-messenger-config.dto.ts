import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FacebookMessengerConfigDto {
  @ApiProperty({ example: 'EAAxxxxxxxxxxxx' })
  @IsString()
  accessToken: string;

  @ApiProperty({ example: '123456789012345' })
  @IsString()
  pageId: string;

  @ApiProperty({ example: 'EAAxxxxxxxxxxxx', required: false })
  @IsString()
  @IsOptional()
  refreshToken?: string;
}
