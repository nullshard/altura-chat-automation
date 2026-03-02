import { ApiProperty } from '@nestjs/swagger';

export class SystemHealthDto {
  @ApiProperty({ enum: ['healthy', 'degraded', 'unhealthy'] })
  status: 'healthy' | 'degraded' | 'unhealthy';

  @ApiProperty({ enum: ['connected', 'disconnected'] })
  database: 'connected' | 'disconnected';

  @ApiProperty({ description: 'Uptime in milliseconds' })
  uptime: number;

  @ApiProperty({ description: 'Application version' })
  version: string;
}

export class SystemEnvironmentDto {
  @ApiProperty({ description: 'Node.js version' })
  nodeVersion: string;

  @ApiProperty({ description: 'Environment (development/production)' })
  environment: string;

  @ApiProperty({ description: 'Deployment region' })
  region: string;
}
