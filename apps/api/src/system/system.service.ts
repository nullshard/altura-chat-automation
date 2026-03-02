import { Injectable } from '@nestjs/common';
import { SystemRepository } from './system.repository';
import { SystemHealthDto, SystemEnvironmentDto } from './dto/system.dto';

@Injectable()
export class SystemService {
  constructor(private readonly systemRepo: SystemRepository) {}

  async getHealth(): Promise<SystemHealthDto> {
    const isDbConnected = await this.systemRepo.checkDatabaseHealth();
    const status = isDbConnected ? 'healthy' : 'degraded';

    return {
      status,
      database: isDbConnected ? 'connected' : 'disconnected',
      uptime: process.uptime() * 1000,
      version: process.env.npm_package_version || '1.0.0',
    };
  }

  getEnvironment(): SystemEnvironmentDto {
    return {
      nodeVersion: process.version,
      environment: process.env.NODE_ENV || 'development',
      region: process.env.REGION || 'unknown',
    };
  }
}
