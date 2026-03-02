import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  UnauthorizedException,
  Get,
  Query,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { AgentService } from './agent.service';
import { ExecuteAgentDto } from './dto/execute-agent.dto';
import { GetExecutionsQueryDto } from './dto/get-executions-query.dto';
import { ExecutionDetailDto } from './dto/execution-detail.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';
import { Request } from 'express';

@ApiTags('Agents')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('access_token')
@Controller('agents')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Post('execute')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({
    summary: 'Execute an AI Agent',
    description: 'Triggers an n8n workflow. Requires ADMIN or EDITOR role.',
  })
  @ApiBody({ type: ExecuteAgentDto })
  @ApiResponse({ status: 201, description: 'Agent execution started successfully.' })
  @ApiResponse({ status: 403, description: 'Forbidden (VIEWER not allowed).' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async execute(@Body() body: ExecuteAgentDto, @Req() req: Request) {
    const user = req['user'];

    // Strict identity check using JWT
    if (!user) throw new UnauthorizedException();

    // Determine Organization Context (Priority: Session > User's first org)
    // NOTE: In a full multi-tenant system, we'd expect an activeOrganizationId in the session/token.
    // For this implementation, we extract from the user object attached by JwtAuthGuard via helper or property.
    // Assuming JwtAuthGuard or a global guard ensures user has organizations if strictly required.
    // Here we explicitly look for an ID.

    // Use optional chaining carefully based on your User object structure.
    // Prefer an explicit organizationId when JwtAuthGuard/AuthService sets it,
    // then fall back to an activeOrganizationId or the first organization.
    const organizationId =
      user.organizationId ||
      user.activeOrganizationId ||
      (user.organizations && user.organizations[0]?.id);

    if (!organizationId) {
      throw new UnauthorizedException('No active organization context found for user.');
    }

    return this.agentService.executeAgent(body.agentType, body.input, {
      userId: user.id,
      organizationId: organizationId,
      role: user.role || 'VIEWER',
    });
  }

  @Get('executions')
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({ summary: 'Get execution history with filters' })
  @ApiResponse({ status: 200, description: 'Paginated execution list' })
  getExecutions(@Query() query: GetExecutionsQueryDto, @Req() req: Request) {
    const user = req['user'];
    const organizationId = user.organizationId;
    return this.agentService.getExecutions(organizationId, query);
  }

  @Get('executions/:id')
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({ summary: 'Get execution details' })
  @ApiResponse({ status: 200, type: ExecutionDetailDto })
  @ApiResponse({ status: 404, description: 'Execution not found' })
  getExecutionById(@Param('id') id: string, @Req() req: Request) {
    const user = req['user'];
    const organizationId = user.organizationId;
    return this.agentService.getExecutionById(id, organizationId);
  }

  @Post('executions/:id/retry')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Retry a failed execution' })
  @ApiResponse({ status: 201, description: 'Execution retried successfully' })
  @ApiResponse({ status: 400, description: 'Cannot retry this execution' })
  @ApiResponse({ status: 404, description: 'Execution not found' })
  retryExecution(@Param('id') id: string, @Req() req: Request) {
    const user = req['user'];
    const organizationId = user.organizationId;
    return this.agentService.retryExecution(id, organizationId);
  }

  @Post('executions/:id/cancel')
  @Roles(Role.ADMIN, Role.EDITOR)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel a running execution' })
  @ApiResponse({ status: 200, description: 'Execution cancelled successfully' })
  @ApiResponse({ status: 400, description: 'Cannot cancel this execution' })
  @ApiResponse({ status: 404, description: 'Execution not found' })
  cancelExecution(@Param('id') id: string, @Req() req: Request) {
    const user = req['user'];
    const organizationId = user.organizationId;
    return this.agentService.cancelExecution(id, organizationId);
  }
}
