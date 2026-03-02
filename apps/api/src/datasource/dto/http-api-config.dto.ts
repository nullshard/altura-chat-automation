import { IsString, IsEnum, IsOptional, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class HttpApiConfigDto {
  @ApiProperty({ example: 'GET', enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'] })
  @IsEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
  method: string;

  @ApiProperty({ example: 'https://api.example.com/data' })
  @IsString()
  url: string;

  @ApiProperty({
    required: false,
    example: { 'Content-Type': 'application/json', Authorization: 'Bearer token' },
  })
  @IsObject()
  @IsOptional()
  headers?: Record<string, string>;

  @ApiProperty({
    required: false,
    example: { page: '1', limit: '10' },
  })
  @IsObject()
  @IsOptional()
  params?: Record<string, string>;

  @ApiProperty({
    required: false,
    example: { key: 'value' },
  })
  @IsOptional()
  body?: unknown;

  @ApiProperty({
    required: false,
    example: 'bearer',
    enum: ['none', 'basic', 'bearer', 'api_key'],
  })
  @IsString()
  @IsOptional()
  authType?: string;

  @ApiProperty({
    required: false,
    example: { token: 'your_token_here' },
  })
  @IsObject()
  @IsOptional()
  authConfig?: Record<string, unknown>;
}
