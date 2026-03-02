import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class WhatsAppConfigDto {
  @ApiProperty({ example: 'EAAxxxxxxxxxxxx' })
  @IsString()
  accessToken: string;

  @ApiProperty({ example: '123456789012345' })
  @IsString()
  phoneNumberId: string;

  @ApiProperty({ example: '987654321098765' })
  @IsString()
  businessAccountId: string;
}
