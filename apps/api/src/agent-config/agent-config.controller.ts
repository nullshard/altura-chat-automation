import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Patch,
  Param,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
  Delete,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse, ApiParam } from '@nestjs/swagger';
import { AgentConfigService } from './agent-config.service';
import { CreateAgentConfigDto } from './dto/create-agent-config.dto';
import { UpdateAgentConfigDto } from './dto/update-agent-config.dto';
import { ToggleAgentDto } from './dto/toggle-agent.dto';
import { AttachToolDto } from './dto/attach-tool.dto';
import { AgentDetailDto } from './dto/agent-detail.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';
import { AgentType } from './enums/agent-type.enum';

@ApiTags('Agents')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('agents')
export class AgentConfigController {
  constructor(private readonly agentConfigService: AgentConfigService) {}

  @Post()
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Create/configure an agent' })
  @ApiResponse({ status: 201, description: 'Agent configured successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' })
  create(@Req() req, @Body() createAgentConfigDto: CreateAgentConfigDto) {
    const organizationId = req.user.organizationId;
    return this.agentConfigService.create(organizationId, createAgentConfigDto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({ summary: 'List all configured agents for the organization' })
  @ApiResponse({ status: 200, description: 'List of agent configurations (effective state)' })
  findAll(@Req() req) {
    const organizationId = req.user.organizationId;
    return this.agentConfigService.findAll(organizationId);
  }

  @Put(':agentType')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiParam({ name: 'agentType', enum: AgentType })
  @ApiOperation({ summary: 'Update agent configuration' })
  @ApiResponse({ status: 200, description: 'Agent updated successfully' })
  @ApiResponse({ status: 404, description: 'Agent config not found' })
  update(
    @Param('agentType') agentType: AgentType,
    @Req() req,
    @Body() updateAgentConfigDto: UpdateAgentConfigDto
  ) {
    const organizationId = req.user.organizationId;
    // agentType comes from path, not body
    return this.agentConfigService.update(organizationId, agentType, updateAgentConfigDto);
  }

  @Patch(':agentType/toggle')
  @Roles(Role.ADMIN)
  @ApiParam({ name: 'agentType', enum: AgentType })
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Enable/disable an agent' })
  @ApiResponse({ status: 200, description: 'Agent toggled successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Only Admin can toggle' })
  toggle(
    @Param('agentType') agentType: AgentType,
    @Req() req,
    @Body() toggleAgentDto: ToggleAgentDto
  ) {
    const organizationId = req.user.organizationId;
    // agentType comes from path, not body
    return this.agentConfigService.toggle(organizationId, agentType, toggleAgentDto);
  }

  @Get(':agentType')
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiParam({ name: 'agentType', enum: AgentType })
  @ApiOperation({ summary: 'Get agent details with full configuration' })
  @ApiResponse({ status: 200, type: AgentDetailDto })
  @ApiResponse({ status: 404, description: 'Agent config not found' })
  findOne(@Param('agentType') agentType: AgentType, @Req() req) {
    const organizationId = req.user.organizationId;
    return this.agentConfigService.findOne(organizationId, agentType);
  }

  @Post(':agentType/tools')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiParam({ name: 'agentType', enum: AgentType })
  @ApiOperation({ summary: 'Attach a tool to an agent' })
  @ApiResponse({ status: 201, description: 'Tool attached successfully' })
  @ApiResponse({ status: 404, description: 'Agent config not found' })
  attachTool(@Param('agentType') agentType: AgentType, @Req() req, @Body() dto: AttachToolDto) {
    const organizationId = req.user.organizationId;
    return this.agentConfigService.attachTool(organizationId, agentType, dto.toolId);
  }

  @Delete(':agentType/tools/:toolId')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiParam({ name: 'agentType', enum: AgentType })
  @ApiParam({ name: 'toolId', type: String })
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Detach a tool from an agent' })
  @ApiResponse({ status: 204, description: 'Tool detached successfully' })
  @ApiResponse({ status: 404, description: 'Agent config not found' })
  detachTool(
    @Param('agentType') agentType: AgentType,
    @Param('toolId') toolId: string,
    @Req() req
  ) {
    const organizationId = req.user.organizationId;
    return this.agentConfigService.detachTool(organizationId, agentType, toolId);
  }
}
