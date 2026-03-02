import { IsString, IsEnum, IsOptional, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class WebhookConfigDto {
  @ApiProperty({ example: '/webhook/data-receiver' })
  @IsString()
  path: string;

  @ApiProperty({ example: 'POST', enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'] })
  @IsEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
  method: string;

  @ApiProperty({
    required: false,
    example: 'hmac',
    enum: ['none', 'basic', 'bearer', 'api_key', 'hmac'],
  })
  @IsString()
  @IsOptional()
  authType?: string;

  @ApiProperty({
    required: false,
    example: { secret: 'webhook_secret_key' },
  })
  @IsObject()
  @IsOptional()
  authConfig?: Record<string, unknown>;
}
