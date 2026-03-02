import { IsString, IsEnum, IsBoolean, IsOptional, IsObject, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ChannelType } from '../enums/channel-type.enum';

export class CreateChannelDto {
  @ApiProperty({ example: 'Sales WhatsApp' })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({ enum: ChannelType, example: ChannelType.WHATSAPP })
  @IsEnum(ChannelType)
  type: ChannelType;

  @ApiProperty({
    example: {
      accessToken: '******',
      phoneNumberId: '123456789',
    },
    description: 'Configuration object for the channel. Credentials will be encrypted.',
  })
  @IsObject()
  config: Record<string, unknown>;

  @ApiProperty({ default: true, required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
