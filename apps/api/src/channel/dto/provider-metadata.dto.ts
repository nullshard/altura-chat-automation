import { ApiProperty } from '@nestjs/swagger';
import { ChannelType } from '../enums/channel-type.enum';

export class ProviderMetadataDto {
  @ApiProperty({ enum: ChannelType })
  type: ChannelType;

  @ApiProperty({ example: 'Email (SMTP)' })
  name: string;

  @ApiProperty({ example: 'Send emails via SMTP server' })
  description: string;

  @ApiProperty({ example: false })
  requiresOAuth: boolean;

  @ApiProperty({
    example: {
      fields: [
        { name: 'host', type: 'string', required: true, description: 'SMTP server host' },
        { name: 'port', type: 'number', required: true, description: 'SMTP server port' },
      ],
    },
  })
  configSchema: {
    fields: Array<{
      name: string;
      type: string;
      required: boolean;
      description?: string;
    }>;
  };
}
