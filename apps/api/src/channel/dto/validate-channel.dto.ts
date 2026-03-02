import { IsEnum, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ChannelType } from '../enums/channel-type.enum';

export class ValidateChannelDto {
  @ApiProperty({ enum: ChannelType, example: ChannelType.EMAIL })
  @IsEnum(ChannelType)
  type: ChannelType;

  @ApiProperty({
    example: {
      host: 'smtp.gmail.com',
      port: 587,
      secure: true,
      username: 'user@example.com',
      password: '********',
      from: 'noreply@example.com',
    },
    description: 'Provider-specific configuration object',
  })
  @IsObject()
  config: Record<string, unknown>;
}
