import {
  Controller,
  Get,
  Query,
  Req,
  UseGuards,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';
import { Request } from 'express';
import { GetAnalyticsQueryDto } from './dto/get-analytics-query.dto';
import { ExecutionsOverTimeDto } from './dto/executions-over-time.dto';
import { AnalyticsMetricsDto, TopAgentDto } from './dto/analytics-metrics.dto';

@ApiTags('Analytics')
@ApiBearerAuth('access_token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.EDITOR)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('summary')
  @ApiOperation({ summary: 'Get tenant execution summary' })
  @ApiResponse({ status: 200, description: 'Aggregated metrics returned.' })
  async getSummary(@Req() req: Request) {
    const user = req['user'] as any;
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);
    return this.analyticsService.getSummary(organizationId);
  }

  @Get('by-agent')
  @ApiOperation({ summary: 'Get execution counts by agent type' })
  @ApiResponse({ status: 200, description: 'Grouped counts returned.' })
  async getByAgent(@Req() req: Request) {
    const user = req['user'] as any;
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);
    return this.analyticsService.getByAgentType(organizationId);
  }

  @Get('executions')
  @ApiOperation({ summary: 'Get recent executions (sanitized)' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'List of executions returned.' })
  async getExecutions(
    @Req() req: Request,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number
  ) {
    const user = req['user'] as any;
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);
    return this.analyticsService.getRecentExecutions(organizationId, limit);
  }

  @Get('executions-over-time')
  @ApiOperation({ summary: 'Get executions over time (daily/weekly)' })
  @ApiResponse({ status: 200, type: [ExecutionsOverTimeDto] })
  async getExecutionsOverTime(@Req() req: Request, @Query() query: GetAnalyticsQueryDto) {
    const user = req['user'] as any;
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);
    return this.analyticsService.getExecutionsOverTime(organizationId, query);
  }

  @Get('average-duration')
  @ApiOperation({ summary: 'Get average execution duration metrics' })
  @ApiResponse({ status: 200, description: 'Duration metrics returned.' })
  async getAverageDuration(@Req() req: Request, @Query() query: GetAnalyticsQueryDto) {
    const user = req['user'] as any;
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);
    return this.analyticsService.getAverageDuration(organizationId, query);
  }

  @Get('top-agents')
  @ApiOperation({ summary: 'Get top agents by usage' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, type: [TopAgentDto] })
  async getTopAgents(
    @Req() req: Request,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number
  ) {
    const user = req['user'] as any;
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);
    return this.analyticsService.getTopAgents(organizationId, limit);
  }

  @Get('metrics')
  @ApiOperation({ summary: 'Get comprehensive analytics metrics' })
  @ApiResponse({ status: 200, type: AnalyticsMetricsDto })
  async getMetrics(@Req() req: Request, @Query() query: GetAnalyticsQueryDto) {
    const user = req['user'] as any;
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);
    return this.analyticsService.getMetrics(organizationId, query);
  }
}
