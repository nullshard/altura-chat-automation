import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SystemService } from './system.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';
import { SystemHealthDto, SystemEnvironmentDto } from './dto/system.dto';

@ApiTags('System')
@ApiBearerAuth('access_token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('system')
export class SystemController {
  constructor(private readonly systemService: SystemService) {}

  @Get('health')
  @ApiOperation({ summary: 'Get system health (Admin only)' })
  @ApiResponse({ status: 200, type: SystemHealthDto })
  async getHealth() {
    return this.systemService.getHealth();
  }

  @Get('environment')
  @ApiOperation({ summary: 'Get environment info (Admin only)' })
  @ApiResponse({ status: 200, type: SystemEnvironmentDto })
  getEnvironment() {
    return this.systemService.getEnvironment();
  }
}
